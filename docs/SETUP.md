# Setup Guide

## Prerequisites

- **Node.js 20+** and npm 10+
- **Docker** + Docker Compose (for PostgreSQL). Alternatively, point `DATABASE_URL` at any PostgreSQL 14+ instance.

## 1. Install dependencies

From the repository root (uses npm workspaces, installs both apps):

```bash
npm install
```

## 2. Start the database

```bash
npm run db:up
```

This starts:

- **PostgreSQL 16** on `localhost:5432` (db `citrine_growth`, user/pass `citrine`)
- **Adminer** (web DB UI) on `localhost:8080`

Stop it later with `npm run db:down`. Data persists in the `citrine_pgdata` Docker volume.

## 3. Apply schema + seed

```bash
npm run backend:prisma:migrate   # creates tables
npm run backend:seed             # inserts services, blogs, testimonials, etc.
```

The seed creates a default admin: **`admin@citrinegrowth.com` / `Admin@123`**.

## 4. Run the apps

```bash
npm run dev          # both API (:4000) and web (:3000)
```

| URL                         | What            |
| --------------------------- | --------------- |
| http://localhost:3000       | Public website  |
| http://localhost:3000/admin | Admin panel     |
| http://localhost:4000/api   | REST API        |
| http://localhost:8080       | Adminer (DB UI) |

---

## Environment Variables

### `backend/.env`

| Var                                             | Default                                                                    | Notes                                |
| ----------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------ |
| `DATABASE_URL`                                  | `postgresql://citrine:citrine@localhost:5432/citrine_growth?schema=public` | Prisma connection string             |
| `JWT_SECRET`                                    | dev value                                                                  | **Change in production**             |
| `JWT_EXPIRES_IN`                                | `7d`                                                                       | Token lifetime                       |
| `PORT`                                          | `4000`                                                                     | API port                             |
| `CORS_ORIGIN`                                   | `http://localhost:3000`                                                    | Comma-separated allowed origins      |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | see file                                                                   | Used by the seed to create the admin |

### `frontend/.env.local`

| Var                   | Default                     | Notes                                 |
| --------------------- | --------------------------- | ------------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000/api` | Base URL of the API (server + client) |

---

## Common Tasks

| Task               | Command (in `backend/`)                |
| ------------------ | -------------------------------------- |
| Open Prisma Studio | `npm run prisma:studio`                |
| Re-seed            | `npm run seed`                         |
| New migration      | `npx prisma migrate dev --name <name>` |
| Regenerate client  | `npm run prisma:generate`              |

---

## Troubleshooting

**`Can't reach database server`** — Postgres isn't up. Run `npm run db:up` and wait for it to become healthy (`docker ps`).

**Port already in use** — change `PORT` (backend) or run `next dev -p 3001` (frontend), and update `CORS_ORIGIN` / `NEXT_PUBLIC_API_URL` to match.

**Admin login fails** — make sure you ran the seed. Reset with `npm run backend:seed`.

**Frontend shows empty sections** — the API isn't running or reachable. The site degrades gracefully (empty data) but needs the API up for real content. Check `NEXT_PUBLIC_API_URL`.

**Prisma client out of date after schema change** — run `npm run prisma:generate` in `backend/`.

---

## Production Notes

- Set a strong `JWT_SECRET` and change the admin password.
- Run `prisma migrate deploy` (not `dev`) in CI/CD.
- Build: `npm run build` in each app; serve `backend` with `node dist/main` and `frontend` with `next start`.
- Put the API behind HTTPS and restrict `CORS_ORIGIN` to your real domain.
