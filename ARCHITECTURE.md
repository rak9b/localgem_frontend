# Connectify - Architecture & Implementation Guide

## 1. System Overview
Connectify is a full-stack Events & Activities Platform designed to bridge online discovery with offline connection. The system is built using a **Monorepo-style** structure (conceptually) with a distinct separation between the Client (Frontend) and Server (Backend).

## 2. Technology Stack

### Frontend (Client)
- **Framework:** React 18 (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Framer Motion (Animations)
- **State Management:** React Context API (Auth, Theme)
- **Routing:** React Router v6
- **Forms:** React Hook Form + Zod Validation

### Backend (Server - Conceptual/Planned)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens) + Bcrypt
- **Payment:** Stripe API

---

## 3. Application Page Mappings & Data Flow

| Frontend Route | Component | Access Level | Backend Service / API Endpoint | Description |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Home.tsx` | Public | `GET /api/events/featured`<br>`GET /api/hosts/top` | Landing page with hero, search, and featured content. |
| `/events` | `Events.tsx` | Public | `GET /api/events?category=x&search=y` | Search and filter events with pagination. |
| `/events/:id` | `EventDetails.tsx` | Public | `GET /api/events/:id` | Detailed event view. |
| `/events/:id` (Action) | `EventDetails.tsx` | User | `POST /api/bookings` | Join an event (Payment Intent creation). |
| `/login` | `Login.tsx` | Public | `POST /api/auth/login` | User authentication & JWT issuance. |
| `/register` | `Login.tsx` | Public | `POST /api/auth/register` | New user registration. |
| `/dashboard` | `Dashboard.tsx` | Protected | `GET /api/users/dashboard` | Role-specific stats (User vs Host). |
| `/create-event` | `CreateEvent.tsx` | Host Only | `POST /api/events` | Create a new event listing. |
| `/profile` | `Profile.tsx` | Protected | `GET /api/users/profile` | View and edit user profile. |
| `/how-it-works` | `HowItWorks.tsx` | Public | Static Content | Educational guide. |

---

## 4. Security Standards

### Authentication & Authorization
- **JWT Strategy:** Access tokens are short-lived (15m), Refresh tokens are HTTP-only cookies (7d).
- **Role-Based Access Control (RBAC):** Middleware checks `user.role` (GUEST, USER, HOST, ADMIN) before processing sensitive requests.
- **Password Security:** All passwords hashed using `bcrypt` with a salt round of 10.

### Data Protection
- **Input Validation:** All incoming data is validated using `Zod` schemas on both Frontend and Backend.
- **CORS:** Restricted to trusted domains.
- **Rate Limiting:** Applied to Auth and Payment endpoints to prevent abuse.

### Payment Security
- **PCI Compliance:** We use Stripe Elements/Hosted Pages. No raw credit card data touches our servers.
- **Webhooks:** Stripe webhooks are verified using the signing secret to prevent spoofing.
- **Idempotency:** Idempotency keys used for payment requests to prevent double-charging.

---

## 5. Deployment Strategy

### Frontend
- **Platform:** Vercel / Netlify
- **Build Command:** `yarn build`
- **Output:** `dist/` folder served via CDN.

### Backend
- **Platform:** Railway / Render / AWS
- **Process:** Dockerized Node.js container.
- **Database:** Managed PostgreSQL instance (e.g., Supabase, Neon).
