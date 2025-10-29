import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import {z} from 'zod';
import jwt from 'jsonwebtoken';
import QRCode from 'qrcode';
import { PrismaClient } from '@prisma/client';
import {Redis} from 'ioredis';
import pino from 'pino';
import pinoHttp from 'pino-http';
import crypto from 'node:crypto';

const app = express();
const prisma = new PrismaClient();
const redis = new Redis(process.env.REDIS_URL  ?? 'redis://127.0.0.1:6379', {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  enableReadyCheck: false,
  retryStrategy: (times) => Math.min(times * 200, 2000)
});

let redisOk = false;

try {
  await redis.connect();
  redisOk = true;
  console.log('✅ Redis conectado');
} catch (e) {
  console.warn('⚠️  Redis no disponible, usando fallback en memoria:', e?.code || e?.message);
}


// fallback en memoria para desarrollo
const holdsMem = new Map(); // key -> {holdId, expiresAt}
const blacklistedTokens = new Set(); // tokens revocados en memoria

const setHold = async (key, holdId, ttlSec) => {
  if (redisOk) return redis.set(key, holdId, 'EX', ttlSec);
  holdsMem.set(key, { holdId, expiresAt: Date.now() + ttlSec * 1000 });
};

const getHold = async (key) => {
  if (redisOk) return redis.get(key);
  const v = holdsMem.get(key);
  if (!v) return null;
  if (Date.now() > v.expiresAt) {
    holdsMem.delete(key);
    return null;
  }
  return v.holdId;
};

const delHold = async (key) => {
  if (redisOk) return redis.del(key);
  holdsMem.delete(key);
};

// Funciones para blacklist de tokens
const addToBlacklist = async (token, ttlSec = 3600) => {
  if (redisOk) return redis.set(`blacklist:${token}`, '1', 'EX', ttlSec);
  blacklistedTokens.add(token);
  // Limpiar después del TTL en memoria
  setTimeout(() => blacklistedTokens.delete(token), ttlSec * 1000);
};

const isBlacklisted = async (token) => {
  if (redisOk) return await redis.get(`blacklist:${token}`) !== null;
  return blacklistedTokens.has(token);
};

const log = pino({ level: 'info' });

app.use(pinoHttp({ logger: log }));
app.use(helmet());
app.use(cors({ origin: process.env.APP_BASE_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 60_000, max: 120 }));

//Helpers auth
const sign = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
const auth = (req, _res, next) => {
  const t = req.headers.authorization?.replace('Bearer ', '');
  if (t) { try { req.user = jwt.verify(t, process.env.JWT_SECRET); } catch {} }
  next();
};
app.use(auth);

// --- Listar holds por función ---
const listHoldsForFunction = async (functionId) => {
  const items = [];
  if (redisOk) {
    // En dev se vale KEYS; en prod usar SCAN
    const keys = await redis.keys(`hold:${functionId}:*`);
    for (const k of keys) {
      // formato: hold:functionId:sectionId:row:seat
      const [, , sectionId, row, seat] = k.split(':');
      items.push({ sectionId, row: Number(row), seat: Number(seat) });
    }
    return items;
  }
  // Fallback memoria
  for (const k of holdsMem.keys()) {
    if (!k.startsWith(`hold:${functionId}:`)) continue;
    const [, , sectionId, row, seat] = k.split(':');
    items.push({ sectionId, row: Number(row), seat: Number(seat) });
  }
  return items;
};


// 🔒 middlewares de auth fuerte
const requireAuth = async (req, res, next) => {
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (!token) return res.status(401).json({ ok: false, error: 'NO_TOKEN' });
  
  // Verificar si el token está en blacklist
  if (await isBlacklisted(token)) {
    return res.status(401).json({ ok: false, error: 'TOKEN_REVOKED' });
  }
  
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // { sub, role, iat, exp }
    req.user = payload;
    req.token = token; // Guardar el token para logout
    next();
  } catch {
    return res.status(401).json({ ok: false, error: 'INVALID_OR_EXPIRED_TOKEN' });
  }
};

const requireRole = (role) => (req, res, next) => {
  if (!req.user?.role || req.user.role !== role) {
    return res.status(403).json({ ok: false, error: 'FORBIDDEN' });
  }
  next();
};

//Health check
app.get('/health', (_req, res) => { res.json({ok: true, now: new Date().toISOString()}); });


// Validación sesion front
app.get('/auth/me', requireAuth, async (req, res) => {
  const me = await prisma.user.findUnique({
    where: { id: req.user.sub },
    select: { id: true, email: true, role: true, createdAt: true },
  });
  res.json({ ok: true, user: me });
});


//Auth register
app.post('/auth/register', async (req, res) => {
    const body = z.object({
        email: z.string().email(),
        password: z.string().min(6),
    }).parse(req.body);
    const bcrypt = (await import('bcrypt')).default;
    const hash = await bcrypt.hash(body.password, 10);
    const user = await prisma.user.create({
      data: { email: body.email, password: hash, role: 'USER' }
    });
    res.json({ ok: true, token: sign({ sub: user.id, role: user.role || 'USER' }) });
});


//Auth login
app.post('/auth/login', async (req, res) => {
    const body = z.object({
        email: z.string().email(),
        password: z.string().min(6),
    }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: body.email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const bcrypt = (await import('bcrypt')).default;
    const valid = await bcrypt.compare(body.password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ ok: true, token: sign({ sub: user.id, role: user.role || 'USER' }) });
});


// Auth logout - Invalida el token actual
app.post('/auth/logout', requireAuth, async (req, res) => {
  try {
    // Calcular el TTL restante del token (tiempo hasta expiración)
    const exp = req.user.exp; // timestamp de expiración del JWT
    const now = Math.floor(Date.now() / 1000);
    const ttl = exp - now;
    
    // Solo agregar a blacklist si el token aún es válido
    if (ttl > 0) {
      await addToBlacklist(req.token, ttl);
    }
    
    res.json({ ok: true, message: 'Sesión cerrada exitosamente' });
  } catch (error) {
    log.error('Error en logout:', error);
    res.status(500).json({ ok: false, error: 'Error al cerrar sesión' });
  }
});


// === Eventos ===
app.get('/events', async (_req, res) => {
  const events = await prisma.event.findMany({ include: { venue: true, functions: true } });
  res.json({ ok: true, events });
});
app.get('/functions/:id', async (req, res) => {
  const fn = await prisma.function.findUnique({
    where: { id: req.params.id },
    include: { event: true, sections: { include: { section: true } } },
  });
  res.json({ ok: true, function: fn });
});

// === Hold (reserva temporal) ===
app.post('/hold', async (req, res) => {
  const body = z.object({
    functionId: z.string(),
    items: z.array(z.object({ sectionId: z.string(), row: z.number(), seat: z.number() }))
  }).parse(req.body);

  // 1) Validar disponibilidad (no vendido / no en hold)
  for (const it of body.items) {
    const key = `hold:${body.functionId}:${it.sectionId}:${it.row}:${it.seat}`;
    const sold = await prisma.ticket.findFirst({
      where: { functionId: body.functionId, sectionId: it.sectionId, row: it.row, seat: it.seat }
    });
    const h = await getHold(key);
    if (sold || h) return res.status(409).json({ ok: false, error: 'SEAT_UNAVAILABLE' });
  }

  // 2) Crear holds con TTL (10 min)
  const holdId = crypto.randomUUID();
  await Promise.all(body.items.map(it => {
    const key = `hold:${body.functionId}:${it.sectionId}:${it.row}:${it.seat}`;
    return setHold(key, holdId, 600);
  }));

  res.json({ ok: true, holdId, expiresIn: 600 });
});


// === Checkout simulado ===
app.post('/checkout', async (req, res) => {
  const body = z.object({
    holdId: z.string(),
    functionId: z.string(),
    items: z.array(z.object({
      sectionId: z.string(),
      row: z.number(),
      seat: z.number(),
      price: z.number()
    }))
  }).parse(req.body);

  // 1) Validar que cada asiento siga bloqueado por este holdId
  for (const it of body.items) {
    const key = `hold:${body.functionId}:${it.sectionId}:${it.row}:${it.seat}`;
    const v = await getHold(key);
    if (v !== body.holdId) {
      return res.status(409).json({ ok: false, error: 'HOLD_EXPIRED' });
    }
  }

  // 2) Usuario (usa el autenticado o uno demo si no hay auth en dev)
  const userId = req.user?.sub ?? (await prisma.user.findFirst())?.id;
  if (!userId) return res.status(401).json({ ok: false, error: 'AUTH_REQUIRED' });

  // 3) Total
  const total = body.items.reduce((a, b) => a + b.price, 0);

  // 4) Crear orden + tickets (transacción)
  const result = await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({ data: { userId, status: 'PAID', total } });

    const tickets = await Promise.all(body.items.map(async it => {
      const qrPayload = crypto.randomUUID();

      // liberar el hold del asiento
      const key = `hold:${body.functionId}:${it.sectionId}:${it.row}:${it.seat}`;
      await delHold(key);

      // crear ticket vendido
      return tx.ticket.create({
        data: {
          orderId: order.id,
          functionId: body.functionId,
          sectionId: it.sectionId,
          row: it.row,
          seat: it.seat,
          qrCode: qrPayload
        }
      });
    }));

    return { order, tickets };
  });

  // 5) Generar QR (base64) para mostrar en el front
  const qrs = await Promise.all(result.tickets.map(t => QRCode.toDataURL(t.qrCode)));
  res.json({
    ok: true,
    order: result.order,
    tickets: result.tickets.map((t, i) => ({ ...t, qrImage: qrs[i] }))
  });
});


// === Escaneo QR ===
app.post('/scan/:code', async (req, res) => {
  const t = await prisma.ticket.findFirst({ where: { qrCode: req.params.code } });
  if (!t) return res.status(404).json({ ok: false });
  if (t.usedAt) return res.status(409).json({ ok: false, error: 'ALREADY_USED' });
  await prisma.ticket.update({ where: { id: t.id }, data: { usedAt: new Date() } });
  res.json({ ok: true, ticketId: t.id });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => log.info(`✅ API running at http://localhost:${PORT}`));

// === Disponibilidad de asientos por función ===
app.get('/functions/:id/availability', async (req, res) => {
  const functionId = req.params.id;

  // vendidos (tickets ya emitidos)
  const sold = await prisma.ticket.findMany({
    where: { functionId },
    select: { sectionId: true, row: true, seat: true },
  });

  // en hold (reservas temporales activas)
  const held = await listHoldsForFunction(functionId);

  res.json({ ok: true, occupied: sold, held });
});