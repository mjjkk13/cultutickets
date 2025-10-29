<h1 align="center">🎟️ CultuTickets — Full Stack Ticketing Platform</h1>

<p align="center">
  <b>Compra tus entradas culturales sin filas, con QR y experiencia moderna.</b><br>
  Desarrollado con <code>React</code> + <code>Node.js</code> + <code>Prisma</code> + <code>MySQL</code>
</p>

<p align="center">
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-18+-green?logo=node.js&logoColor=white" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18-blue?logo=react&logoColor=white" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwindcss&logoColor=white" /></a>
  <a href="https://www.mysql.com/"><img src="https://img.shields.io/badge/MySQL-8.0-orange?logo=mysql&logoColor=white" /></a>
  <a href="https://www.prisma.io/"><img src="https://img.shields.io/badge/Prisma-ORM-blueviolet?logo=prisma&logoColor=white" /></a>
  <a href="https://daisyui.com/"><img src="https://img.shields.io/badge/DaisyUI-Enabled-pink?logo=tailwindcss" /></a>
</p>

---

## 🧭 Descripción general

**CultuTickets** es una aplicación web **full-stack** inspirada en *TuBoleta*, que permite:
- Explorar eventos culturales, conciertos y teatro.  
- Seleccionar asientos y reservar temporalmente (*hold system*).  
- Generar **tickets digitales con QR**.  
- Comprar entradas de forma segura y moderna.

Desarrollada bajo principios **SOLID**, **arquitectura cloud-ready**, y enfoque en **UI/UX profesional**.

---

## 🚀 Stack Tecnológico

### 🔹 Frontend
- ⚛️ **React 18** (sin TypeScript)
- 💨 **Tailwind CSS + DaisyUI**  
- 🧭 **React Router DOM**  
- 🔐 Autenticación con JWT  
- ⚙️ Vite como bundler  

### 🔹 Backend
- 🧠 **Node.js + Express 5**  
- 🗄️ **MySQL + Prisma ORM**  
- 🔐 **JWT + bcrypt** para seguridad  
- 🧾 **QRCode** para entradas digitales  
- ⚙️ **Redis** (con fallback en memoria)
- 🛡️ **Helmet + Rate Limit + Pino Logging**

---

## 🗂️ Estructura del Proyecto

```
cultutickets/
├── services/
│   └── api/
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── seed.js
│       ├── src/
│       │   ├── server.js
│       │   ├── config/
│       │   │   ├── database.js
│       │   │   └── jwt.js
│       │   ├── controllers/      # Capa de controladores
│       │   │   ├── authController.js
│       │   │   ├── eventController.js
│       │   │   └── orderController.js
│       │   ├── services/         # Lógica de negocio
│       │   │   ├── authService.js
│       │   │   ├── eventService.js
│       │   │   ├── orderService.js
│       │   │   └── qrService.js
│       │   ├── repositories/     # Acceso a datos
│       │   │   ├── userRepository.js
│       │   │   ├── eventRepository.js
│       │   │   └── orderRepository.js
│       │   ├── middleware/
│       │   │   ├── authMiddleware.js
│       │   │   ├── errorHandler.js
│       │   │   └── validator.js
│       │   ├── routes/
│       │   │   ├── authRoutes.js
│       │   │   ├── eventRoutes.js
│       │   │   └── orderRoutes.js
│       │   └── utils/
│       │       ├── jwt.js
│       │       ├── email.js
│       │       └── qrGenerator.js
│       └── .env
│
└── apps/
    └── web/
        ├── src/
        │   ├── main.jsx
        │   ├── App.jsx
        │   │
        │   ├── components/
        │   │   ├── ui/              # Componentes base reutilizables
        │   │   │   ├── Button.jsx
        │   │   │   ├── Card.jsx
        │   │   │   ├── Input.jsx
        │   │   │   ├── Modal.jsx
        │   │   │   ├── Badge.jsx
        │   │   │   └── Spinner.jsx
        │   │   │
        │   │   ├── layout/          # Componentes de estructura
        │   │   │   ├── Navbar.jsx
        │   │   │   ├── Footer.jsx
        │   │   │   ├── Container.jsx
        │   │   │   └── Layout.jsx
        │   │   │
        │   │   └── features/        # Componentes específicos
        │   │       ├── EventCard.jsx
        │   │       ├── EventFilters.jsx
        │   │       ├── SeatSelector.jsx
        │   │       ├── TicketCard.jsx
        │   │       └── Hero.jsx
        │   │
        │   ├── pages/
        │   │   ├── Home.jsx
        │   │   ├── Events.jsx
        │   │   ├── EventDetail.jsx
        │   │   ├── Checkout.jsx
        │   │   ├── Orders.jsx
        │   │   ├── Login.jsx
        │   │   └── Register.jsx
        │   │
        │   ├── hooks/               # Custom Hooks
        │   │   ├── useAuth.js
        │   │   ├── useEvents.js
        │   │   ├── useOrders.js
        │   │   └── useDebounce.js
        │   │
        │   ├── services/            # Servicios API
        │   │   ├── api.js
        │   │   ├── authService.js
        │   │   ├── eventService.js
        │   │   └── orderService.js
        │   │
        │   ├── context/             # Context API
        │   │   ├── AuthContext.jsx
        │   │   └── CartContext.jsx
        │   │
        │   ├── utils/
        │   │   ├── constants.js
        │   │   ├── formatters.js
        │   │   └── validators.js
        │   │
        │   └── assets/
        │       └── images/
        │
        ├── tailwind.config.js
        ├── postcss.config.js
        └── package.json
```

---

## ⚙️ Instalación y Configuración

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tuusuario/cultutickets-app.git
cd cultutickets-app
```

---

### 2️⃣ Configurar el backend

```bash
cd services/api
npm install
```

#### Crear el archivo `.env`

```env
DATABASE_URL="mysql://root:tu_password@localhost:3306/cultutickets"
JWT_SECRET="supersecreto123"
REDIS_URL="redis://127.0.0.1:6379"
APP_BASE_URL="http://localhost:5173"
PORT=4000
```

#### Inicializar base de datos

```bash
npx prisma db push
npm run db:seed
```

> 🧩 Si no tienes Redis, el backend usa un **fallback en memoria** automáticamente.

#### Iniciar servidor

```bash
npm run dev
```

🌐 API disponible en: [http://localhost:4000](http://localhost:4000)

---

### 3️⃣ Configurar el frontend

```bash
cd ../../apps/web
npm install
npm run dev
```

🌐 App disponible en: [http://localhost:5173](http://localhost:5173)

---

## 🌐 Endpoints Principales (API)

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/health` | Verifica el estado del servidor |
| `POST` | `/auth/register` | Registro de usuario |
| `POST` | `/auth/login` | Inicio de sesión (JWT) |
| `GET` | `/events` | Lista de eventos disponibles |
| `POST` | `/hold` | Reserva temporal de asientos (600s) |
| `POST` | `/checkout` | Compra y genera tickets QR |
| `POST` | `/scan/:code` | Valida ticket QR al ingresar |

---

## 🎨 Frontend — Secciones

| Ruta | Descripción |
|------|--------------|
| `/` | Landing page (hero, beneficios, destacados, CTA) |
| `/events` | Catálogo de eventos |
| `/auth/login` | Iniciar sesión |
| `/auth/register` | Crear cuenta |
| `/checkout` | Confirmar compra |
| `/orders` | Ver compras previas |

---

## 💎 Diseño UI/UX

- Hero **glassmorphism** con overlay degradado.  
- Tarjetas animadas y responsivas.  
- Layout adaptable a móviles, tablets y desktop.  
- Skeletons de carga y badges informativos.  
- Gradientes con marca propia.  
- Footer minimalista y coherente.  

---

## 🧪 Seguridad & Buenas Prácticas

- **Helmet:** cabeceras HTTP seguras  
- **Rate Limit:** protección anti-fuerza bruta  
- **bcrypt:** hash de contraseñas  
- **JWT:** autenticación sin estado  
- **Redis:** control de TTL en reservas  
- **Pino:** logging estructurado  

---

## 🧰 Scripts útiles

| Comando | Acción |
|----------|--------|
| `npm run dev` | Ejecuta servidor con nodemon |
| `npm run start` | Inicia en producción |
| `npm run db:push` | Sincroniza Prisma |
| `npm run db:seed` | Carga datos de prueba |
| `npx prisma studio` | Interfaz visual de base de datos |

---

## 👩‍💻 Autoría

Desarrollado por **Mariana Jiménez**  
Proyecto académico–profesional con énfasis en:  
- Arquitectura cloud  
- Principios SOLID  
- Escalabilidad y mantenibilidad  
- Experiencia de usuario (UI/UX)

---

## 🧭 Próximas mejoras

- Dashboard administrativo  
- Integración con pasarelas de pago (Stripe/Wompi)  
- Notificaciones por correo  
- Roles extendidos (ADMIN/USER)  
- Sistema de reseñas y favoritos  

---

## 🪪 Licencia

**MIT License © 2025 — CultuTickets.**  
Libre para uso académico y profesional con atribución.

---

<p align="center">
  <img src="https://img.shields.io/badge/Hecho%20por-%20%20Mariana%20Jiménez-blue" />
</p>
