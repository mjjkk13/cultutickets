import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import crypto from 'node:crypto';

const db = new PrismaClient();

async function main() {
  console.log('🚀 Seeding CultuTickets…');

  // === Usuarios demo ===
  const bcrypt = (await import('bcrypt')).default;
  const hash = await bcrypt.hash('demo123', 10);

  const user = await db.user.upsert({
    where: { email: 'demo@demo.com' },
    update: {},
    create: { email: 'demo@demo.com', password: hash, role: 'USER' },
  });

  const admin = await db.user.upsert({
    where: { email: 'admin@cultu.com' },
    update: {},
    create: { email: 'admin@cultu.com', password: hash, role: 'ADMIN' },
  });

  // === Venues ===
  const teatro = await db.venue.create({ data: { name: 'Teatro Central' } });
  const arena  = await db.venue.create({ data: { name: 'Movistar Arena Bogotá' } });

  // === Sections (layout = {rows, cols}) ===
  const platea  = await db.section.create({ data: { name: 'Platea',  venueId: teatro.id, layout: { rows: 10, cols: 14 }, price: 120000 } });
  const balcon  = await db.section.create({ data: { name: 'Balcón',  venueId: teatro.id, layout: { rows:  8, cols: 12 }, price:  90000 } });
  const vip     = await db.section.create({ data: { name: 'VIP',     venueId: arena.id,  layout: { rows:  6, cols: 10 }, price: 250000 } });
  const general = await db.section.create({ data: { name: 'General', venueId: arena.id,  layout: { rows: 12, cols: 16 }, price: 100000 } });

  // === Events (name/image) ===
  const ev1 = await db.event.create({
    data: {
      name: 'Concierto Sinfónico Star Wars',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1200',
      venueId: teatro.id,
    },
  });

  const ev2 = await db.event.create({
    data: {
      name: 'Musical: El Rey León',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200',
      venueId: arena.id,
    },
  });

  const ev3 = await db.event.create({
    data: {
      name: 'Obra de Teatro: Hamlet',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200',
      venueId: teatro.id,
    },
  });

  // === Functions (startsAt en fechas futuras) ===
  const fn1 = await db.function.create({ data: { eventId: ev1.id, startsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) } });
  const fn2 = await db.function.create({ data: { eventId: ev2.id, startsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } });
  const fn3 = await db.function.create({ data: { eventId: ev3.id, startsAt: new Date(Date.now() +12 * 24 * 60 * 60 * 1000) } });

  // === EventSection (relación función-sección) ===
  await db.eventSection.createMany({
    data: [
      { functionId: fn1.id, sectionId: platea.id },
      { functionId: fn1.id, sectionId: balcon.id },
      { functionId: fn2.id, sectionId: vip.id },
      { functionId: fn2.id, sectionId: general.id },
      { functionId: fn3.id, sectionId: platea.id },
      { functionId: fn3.id, sectionId: general.id },
    ],
    skipDuplicates: true,
  });

  // === (Opcional) Tickets vendidos para probar disponibilidad ===
  // Crea una orden pagada y dos asientos vendidos en fn1/Platea
  const order = await db.order.create({
    data: { userId: user.id, status: 'PAID', total: 240000 },
  });

  await db.ticket.createMany({
    data: [
      { orderId: order.id, functionId: fn1.id, sectionId: platea.id, row: 1, seat: 1, qrCode: crypto.randomUUID() },
      { orderId: order.id, functionId: fn1.id, sectionId: platea.id, row: 1, seat: 2, qrCode: crypto.randomUUID() },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Seed listo: usuarios, venues, sections, events, functions, eventSections y 2 tickets vendidos.');
}

main()
  .catch((e) => { console.error('❌ Error en seed:', e); process.exit(1); })
  .finally(async () => { await db.$disconnect(); });
