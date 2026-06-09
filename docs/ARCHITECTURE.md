# Architecture

## Overview

```
┌────────────────────────┐        HTTP (REST, JSON)        ┌────────────────────────┐
│   Next.js 14 frontend  │  ───────────────────────────▶  │     NestJS API (/api)  │
│  (App Router, RSC)     │                                 │                        │
│                        │  ◀───────────────────────────  │     Prisma ORM         │
│  - public pages (RSC)  │                                 │        │               │
│  - admin (client + JWT)│                                 │        ▼               │
└────────────────────────┘                                 │   PostgreSQL 16        │
                                                           └────────────────────────┘
```

- **Public pages** are React Server Components that fetch from the API at request time and render HTML on the server (good SEO, fast first paint). Data fetching uses a small `apiGet` helper with a fallback so the UI never crashes if the API is down.
- **Interactive widgets** (counter, testimonials slider, FAQ accordion, contact form, nav) are Client Components (`'use client'`).
- **Admin** is fully client-side: it logs in, stores the JWT in `localStorage`, and calls protected endpoints with a `Bearer` token.

---

## Backend (NestJS)

Feature-module architecture. Each domain is a self-contained module:

| Module | Endpoints | Auth |
|--------|-----------|------|
| `auth` | `POST /auth/login`, `GET /auth/me` | login public / me protected |
| `blog` | list, by-slug (public); admin list, create, update, delete (protected) | mixed |
| `category` | list with post counts | public |
| `service` | list, by-slug | public |
| `testimonial` / `project` / `faq` / `stat` | list | public |
| `contact` | submit (public); list, mark-read, delete (protected) | mixed |

Cross-cutting:
- **`PrismaModule`** is `@Global()`, exposing a single `PrismaService` (a `PrismaClient` that connects on module init).
- **`ConfigModule`** loads `.env` globally.
- **Global `ValidationPipe`** (`whitelist`, `transform`, `forbidNonWhitelisted`) validates all DTOs.
- **JWT** via `@nestjs/jwt` + Passport `JwtStrategy`; protected routes use `JwtAuthGuard`.
- Global prefix `api`, CORS restricted to `CORS_ORIGIN`.

---

## Data Model (Prisma)

```
AdminUser ──< BlogPost >── Category
Service        Testimonial      Project
Faq            Stat             ContactSubmission
```

| Model | Purpose |
|-------|---------|
| `AdminUser` | admin accounts (bcrypt password hash); authors of posts |
| `Category` | blog categories (Shopify, Magento, SEO, …) |
| `BlogPost` | articles; unique slug, Markdown `content`, `published` flag, FK → Category & AdminUser |
| `Service` | service cards (title, description, lucide `icon` name, `order`) |
| `Testimonial` | client reviews (name, role, company, rating, avatar) |
| `Project` | portfolio items |
| `Faq` | FAQ entries |
| `Stat` | counter numbers (value + suffix) |
| `ContactSubmission` | contact-form messages with `read` flag |

Slugs are generated and de-duplicated server-side in `BlogService`.

---

## Frontend (Next.js)

```
src/
├── app/
│   ├── page.tsx                # home — composes all sections
│   ├── about/ services/        # static-ish marketing pages
│   ├── blog/                   # index (category filter) + [slug] (Markdown)
│   ├── contact/
│   └── admin/                  # login, dashboard, blog, contact (client)
├── components/
│   ├── layout/                 # Navbar, Footer, PageHeader
│   ├── sections/               # Hero, Services, Counter, Testimonials, …
│   ├── admin/                  # AdminShell (sidebar + auth guard)
│   ├── BlogCard, BlogFilter, ContactForm
│   └── ui/Icon                 # dynamic lucide icon by name
└── lib/
    ├── api.ts                  # apiGet (server) + apiFetch (client w/ token)
    ├── types.ts                # shared TS interfaces
    └── auth.ts                 # localStorage token/session helpers
```

### Theming
Tailwind with a custom `citrine` (gold) + `ink` (dark) palette in `tailwind.config.ts`. Reusable component classes (`.btn-primary`, `.card`, `.eyebrow`, `.gold-text`, `.section-title`) live in `globals.css`.

### Why this split?
- RSC for content pages = SEO + speed, no client JS for static content.
- Client components only where interactivity is needed.
- A thin API layer keeps the frontend decoupled — the same API powers the public site and the admin panel.

---

## Request Lifecycle Example — viewing a blog post

1. User hits `/blog/headless-shopify…`.
2. RSC `blog/[slug]/page.tsx` fetches `GET /api/blog/:slug` server-side.
3. NestJS `BlogController` → `BlogService.findBySlug` → Prisma → Postgres.
4. Markdown `content` is rendered with `react-markdown` + `remark-gfm`.
5. Related posts fetched by category; page streamed to the browser.
