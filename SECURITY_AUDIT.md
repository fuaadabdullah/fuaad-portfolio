# Security Audit Status

**Last updated:** January 2, 2027
**Scope:** Portfolio API routes, proof media, and deployment-facing documentation

This file is the current security audit summary. Operational setup and endpoint details live in [docs/SECURITY_CONFIG.md](docs/SECURITY_CONFIG.md) and [docs/API.md](docs/API.md).

## Current Findings

| Area | Status | Evidence |
|---|---|---|
| `/api/contact` admin reads | Fixed | `GET /api/contact` requires `Authorization: Bearer <ADMIN_TOKEN>` and returns `401` with `WWW-Authenticate: Bearer realm="admin"` for missing or invalid tokens. |
| `/api/ai` provider-backed assistant | Fixed | `GET` and `POST` are admin-only. The public chat UI uses `/api/chat`. |
| `/api/chat` public TinyLlama chat | Hardened | Same-origin check, per-IP rate limit, strict Zod body schema (no client system prompts), concurrency cap, timeouts, circuit breaker, curated-first answers, and link allowlisting in the UI. Covered by `app/api/chat/route.test.ts`. |
| `/api/upload` Blob operations | Fixed | `POST`, `GET`, and `DELETE` require the admin Bearer token before Blob operations run. |
| Proof media | Fixed | Project proof media is covered by asset existence tests and cannot include `pending` entries. |
| Error and not-found states | Fixed | Custom `error` and `not-found` app states are covered by `app/error-states.test.tsx`. There is no root `loading.tsx`, so no-JS visitors still receive the real page. |

## Remaining Risk

Contact and chat rate limits use Redis when `REDIS_URL` is set, and fall back to in-memory counters on each instance when Redis is unset or down. Confirm `REDIS_URL` in the deployed environment if shared limits are required.

The public chat no longer calls a model in production, so it can't invent details about Fuaad or follow prompt-injection instructions. The TinyLlama experiment still can when enabled outside production.

## Verification Commands

```bash
corepack pnpm test
corepack pnpm lint
corepack pnpm build
corepack pnpm e2e
```

Focused coverage for the admin route protections lives in:

- `app/api/contact/route.test.ts`
- `app/api/ai/route.test.ts`
- `app/api/upload/route.test.ts`
- `components/chat/useChat.test.ts`
- `data/media-assets.test.ts`
