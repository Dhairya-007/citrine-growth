# API Reference

Base URL: `http://localhost:4000/api`

Auth: protected endpoints require an `Authorization: Bearer <token>` header. Get a token from `POST /auth/login`.

All responses are JSON. Validation errors return `400` with `{ "message": string[] }`. Auth failures return `401`.

---

## Auth

### `POST /auth/login`
```json
// request
{ "email": "admin@citrinegrowth.com", "password": "Admin@123" }

// 200
{
  "accessToken": "eyJ...",
  "user": { "id": "...", "email": "...", "name": "Citrine Admin" }
}
```

### `GET /auth/me` 🔒
Returns the decoded user from the JWT.

---

## Blog

### `GET /blog`
Public list of **published** posts. Query params:
- `category` — category slug (e.g. `shopify`)
- `search` — matches title/excerpt

### `GET /blog/:slug`
Single published-or-not post by slug (includes `category` + `author`). `404` if not found.

### `GET /blog/admin/all` 🔒
Same as list but **includes drafts**. Supports `category` / `search`.

### `POST /blog` 🔒
```json
{
  "title": "My Post",
  "excerpt": "Short summary…",
  "content": "## Markdown body",
  "categoryId": "<category id>",
  "coverImage": "https://…",   // optional
  "readTime": 6,                 // optional, default 5
  "published": true              // optional, default true
}
```
Slug is generated automatically (de-duplicated). Author = current admin.

### `PATCH /blog/:id` 🔒
Partial update (any subset of the create fields). Re-slugs if `title` changes.

### `DELETE /blog/:id` 🔒
`{ "deleted": true }`

---

## Categories

### `GET /categories`
List of categories, each with `_count.posts` (published count).

---

## Services

### `GET /services`
All services ordered by `order`.

### `GET /services/:slug`
Single service.

---

## Testimonials / Projects / FAQs / Stats

| Endpoint | Returns |
|----------|---------|
| `GET /testimonials` | testimonials (ordered) |
| `GET /projects` | portfolio projects (ordered) |
| `GET /faqs` | FAQ entries (ordered) |
| `GET /stats` | counter stats (ordered) |

---

## Contact

### `POST /contact`
Public — used by the contact form.
```json
{
  "name": "Jane Doe",
  "email": "jane@acme.com",
  "phone": "+1 555…",        // optional
  "subject": "New project",   // optional
  "message": "At least 10 characters…"
}
```

### `GET /contact` 🔒
All submissions, newest first.

### `PATCH /contact/:id/read` 🔒
```json
{ "read": true }
```

### `DELETE /contact/:id` 🔒
Deletes a submission.

---

## Quick cURL examples

```bash
# login
TOKEN=$(curl -s -X POST localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@citrinegrowth.com","password":"Admin@123"}' \
  | python3 -c 'import sys,json;print(json.load(sys.stdin)["accessToken"])')

# list draft+published posts
curl -s localhost:4000/api/blog/admin/all -H "Authorization: Bearer $TOKEN"

# submit a contact message (public)
curl -s -X POST localhost:4000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane","email":"jane@acme.com","message":"I would like a quote please."}'
```

🔒 = requires `Authorization: Bearer <token>`
