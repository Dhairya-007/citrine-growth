# Citrine Growth — Full-Stack Agency Website

A production-style rebuild of the [Citrine Growth](https://citrine-growth-engine.lovable.app/) marketing site as a **Next.js 14 (App Router)** frontend backed by a **NestJS + Prisma + PostgreSQL** API, with a JWT-protected **admin panel** for managing blog posts and contact submissions.

> _"We turn your business into a growth engine."_

---

## ✨ Features

**Public site**
- Top bar (phone, email, socials) + sticky header with CTA
- Hero, trust/brands marquee, services grid, about, why-choose-us
- Portfolio showcase, 5-step process, animated counters
- Testimonials slider, FAQ accordion, latest blog
- Contact section with form (writes to DB) + map + details
- Blog index with **category filtering** + Markdown blog detail pages

**Admin panel** (`/admin`)
- JWT login
- Dashboard with live counts + recent messages
- Blog CRUD (create / edit / delete, draft & publish, Markdown editor)
- Contact inbox (read/unread, delete)

**Backend**
- REST API (`/api`) with public read endpoints + protected admin endpoints
- PostgreSQL via Prisma ORM, fully seeded with realistic content
- Validation, CORS, JWT auth (Passport)

---

## 🧱 Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | Next.js 14 (App Router, RSC), TypeScript, Tailwind CSS, lucide-react, react-markdown |
| Backend  | NestJS 10, Prisma 5, Passport-JWT, class-validator |
| Database | PostgreSQL 16 (Docker) |
| Tooling  | Docker Compose, npm workspaces |

---

## 🚀 Quick Start

> Prerequisites: **Node 20+**, **Docker** (for PostgreSQL).

```bash
# 1. install all workspace deps (root)
npm install

# 2. start PostgreSQL (+ Adminer UI on :8080)
npm run db:up

# 3. set up the database schema + seed data
npm run backend:prisma:migrate
npm run backend:seed

# 4. run both apps together
npm run dev
```

- Frontend → http://localhost:3000
- API → http://localhost:4000/api
- Adminer (DB UI) → http://localhost:8080  (server `postgres`, user/pass `citrine`)

**Default admin login:** `admin@citrinegrowth.com` / `Admin@123` → http://localhost:3000/admin

Or run them separately:

```bash
npm run backend:dev    # NestJS on :4000
npm run frontend:dev   # Next.js on :3000
```

---

## 📁 Project Structure

```
citrine-growth/
├── backend/                 # NestJS API
│   ├── prisma/
│   │   ├── schema.prisma     # data models
│   │   └── seed.ts           # seed script
│   └── src/
│       ├── auth/             # JWT login + guard + strategy
│       ├── blog/             # blog CRUD (public read, admin write)
│       ├── category/ service/ testimonial/ project/ faq/ stat/
│       ├── contact/          # public submit + admin inbox
│       └── prisma/           # PrismaService (global)
├── frontend/                # Next.js app
│   └── src/
│       ├── app/              # routes (home, about, services, blog, contact, admin)
│       ├── components/       # layout, sections, admin, ui
│       └── lib/              # api client, types, auth helpers
├── docs/                    # SETUP, ARCHITECTURE, API reference
└── docker-compose.yml       # PostgreSQL + Adminer
```

---

## 📚 Documentation

- [docs/SETUP.md](docs/SETUP.md) — detailed setup, env vars, troubleshooting
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — how the pieces fit together + data model
- [docs/API.md](docs/API.md) — full REST API reference

---

## 🔑 Environment Variables

Both apps ship with working defaults (`backend/.env`, `frontend/.env.local`). See [docs/SETUP.md](docs/SETUP.md) for the full list and production guidance. **Change `JWT_SECRET` and the admin password before deploying.**

---

## 📜 Useful Scripts (root)

| Script | Description |
|--------|-------------|
| `npm run db:up` / `db:down` | Start / stop PostgreSQL |
| `npm run backend:prisma:migrate` | Apply DB migrations |
| `npm run backend:seed` | Seed sample content |
| `npm run dev` | Run API + web together |
| `npm run backend:dev` / `frontend:dev` | Run individually |

Inside `backend/`: `npm run prisma:studio` opens Prisma Studio.
