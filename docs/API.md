# External API Guide

This guide is for external developers integrating with this project APIs.

Canonical contract:
- OpenAPI spec: [openapi.yaml](openapi.yaml)

Base URLs:
- Production: `https://heyimfuaad.is-a.dev`
- Local: `http://localhost:3000`

## Audience And Scope

- Public integration endpoints:
  - `POST /api/chat` (public chat box: answers only from site data)
  - `POST /api/contact`
- Local-only development endpoint:
  - `POST /api/mock-ai` (returns 404 in production)
- Operational/admin endpoints:
  - `GET /api/health` (blog directory readability)
  - `POST /api/ai` (provider-backed assistant; admin token required)
  - `GET /api/ai` (monitoring)
  - `GET /api/contact` (admin token required)
  - `/api/upload` (Blob upload/list/delete; admin token required)

## Assistant API

### POST /api/chat

The endpoint used by the public chat UI. It returns a `text/plain` body. Anything it says about Fuaad comes from site data: curated answers, or project tech lists for technology questions. Questions without enough documented evidence get a fixed reply pointing to the projects, résumé, and contact pages.

Request body:

```json
{
  "messages": [
    { "role": "user", "content": "What is ShopMindAI?" },
    { "role": "assistant", "content": "ShopMindAI is an automotive diagnostic assistant..." },
    { "role": "user", "content": "Who is it built for?" }
  ]
}
```

Rules:
- 1–5 messages; the last one must have `role: "user"`
- `role` is `user` or `assistant` only (client-supplied `system` messages are rejected)
- user messages: max 500 chars; assistant messages: max 1220 chars; body: max 16,000 chars
- `Origin` header must match the site, and `Content-Type` must be `application/json`

Reply routing, reported in the `X-Chat-Source` response header:
- `curated`: answered from reviewed portfolio knowledge or project data
- `abstain`: no site data answers the question, so the fixed "I don't have enough information" reply is returned

With the TinyLlama experiment enabled (`CHAT_TINYLLAMA_EXPERIMENT=true`, ignored on Vercel production), unanswered questions can also return:
- `tinyllama`: streamed from the model
- `cache`: an identical standalone question was answered by the model recently
- `fallback`: the model is busy or unreachable, so the abstention reply is used

Possible errors:
- `400` invalid JSON or request shape
- `403` missing or foreign `Origin`
- `413` request too large
- `415` wrong content type
- `429` more than 10 requests per minute from the client IP (`Retry-After: 60`)

Notes:
- Never calls paid providers, and never calls a model in production. The Ollama URL and token stay server-side.

### GET /api/health

Liveness check for deploy monitors. Returns `200` with `{ "status": "ok" }` when `content/blog` can be read. Returns `503` with `{ "status": "error", "blog": "unreadable" }` if that directory is missing or unreadable.

```bash
curl -sS "http://localhost:3000/api/health"
```

### POST /api/mock-ai (local only)

Development helper that returns a curated local reply. Production and Vercel production return `404`. Same-origin `Origin` is required, and the same per-IP rate limit as chat applies. Do not integrate against this path.

Request body:

```json
{
  "prompt": "What projects are highlighted in this portfolio?"
}
```

Success response (`200`):

```json
{
  "reply": "The portfolio highlights product engineering and fintech-adjacent work."
}
```

Possible errors:
- `400` with `{ "error": "Prompt is required" }`
- `403` missing or foreign `Origin`
- `404` in production
- `429` more than 10 requests per minute from the client IP

Notes:
- This endpoint does not call paid/provider-backed AI services.

### POST /api/ai (Admin)

Generate a provider-backed assistant reply. This endpoint is admin-only.

Auth:
- Header: `Authorization: Bearer <ADMIN_TOKEN>`
- Missing/invalid token returns `401` and `WWW-Authenticate: Bearer realm="admin"`

Notes:
- When `stale` is `true`, the response was served from stale cache and refreshed in the background.
- If provider calls fail, a fallback reply can still be returned with HTTP `200`.

### GET /api/ai (Admin)

Operational status endpoint for assistant internals.

Auth:
- Header: `Authorization: Bearer <ADMIN_TOKEN>`
- Missing/invalid token returns `401` and `WWW-Authenticate: Bearer realm="admin"`

Includes:
- circuit breaker states per provider
- cache configuration (`ttl`, `staleWhileRevalidateTtl`, `redisAvailable`)
- rate-limit configuration (`maxRequestsPerMinute`)

## Upload API

### /api/upload (Admin)

Blob storage administration endpoints for upload, list, and delete operations.

Auth:
- Header: `Authorization: Bearer <ADMIN_TOKEN>`
- Missing/invalid token returns `401` and `WWW-Authenticate: Bearer realm="admin"`

Methods:
- `POST /api/upload`: multipart form upload with a `file` field
- `GET /api/upload`: list Blob files
- `DELETE /api/upload?url=<blob-url>`: delete a Blob file

## Contact API

### POST /api/contact

Submit a public contact form message.

Request body:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "I would like to discuss a project collaboration."
}
```

Validation rules:
- `name`: required, max 100 chars, letters/spaces/hyphen/apostrophe only
- `email`: required, valid email, max 255 chars
- `message`: required, max 5000 chars
- `Origin` header must match the site

Success response (`201`):

```json
{
  "message": "Your message has been received. Thank you for reaching out!",
  "id": "c0f780bb-8371-4a95-8a4b-e6fa7f4d0c2c"
}
```

Possible errors:
- `400` validation error with field-level details
- `403` missing or foreign `Origin`
- `429` too many submissions per IP (5 per 24 hours)
- `503` database is not configured
- `500` submission persistence failure

### GET /api/contact (Admin)

List contact submissions.

Auth:
- Header: `Authorization: Bearer <ADMIN_TOKEN>`
- Missing/invalid token returns `401` and `WWW-Authenticate: Bearer realm="admin"`

Query params:
- `sortBy`: `createdAt` | `email` | `name` (default: `createdAt`)
- `sortOrder`: `asc` | `desc` (default: `desc`)
- `limit`: `1` to `100` (default: `100`)

Example request:

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  "https://heyimfuaad.is-a.dev/api/contact?sortBy=createdAt&sortOrder=desc&limit=50"
```

## Quick Test Commands

```bash
curl -sS -X POST "http://localhost:3000/api/ai" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Summarize this portfolio in one sentence."}'
```

```bash
curl -sS -X POST "http://localhost:3000/api/contact" \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d '{"name":"Jane Doe","email":"jane@example.com","message":"Hello"}'
```

## Versioning

Current contract version is `v1.0.0` in [openapi.yaml](openapi.yaml). Breaking API changes should increment this version and be communicated in release notes.
