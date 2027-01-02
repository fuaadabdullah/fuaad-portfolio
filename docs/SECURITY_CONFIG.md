# Security Configuration

## Overview
This document covers security setup for authenticated endpoints and rate limiting.

## Admin Token Setup

Admin endpoints require authentication. Set the following environment variable:

### Generate a secure token:
```bash
# macOS/Linux - Option 1: OpenSSL
openssl rand -base64 32

# macOS/Linux - Option 2: Node.js (if OpenSSL not available)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### Store in environment:
```bash
# .env.local (development)
ADMIN_TOKEN=your-secure-token-here

# Or Vercel dashboard (production)
# Settings > Environment Variables > ADMIN_TOKEN
```

### Usage example:
```bash
# With curl
ADMIN_TOKEN="your-token-here"
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://heyimfuaad.is-a.dev/api/contact

curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Summarize this portfolio."}' \
  https://heyimfuaad.is-a.dev/api/ai

# With HTTPie
http --auth-type bearer --auth $ADMIN_TOKEN \
  https://heyimfuaad.is-a.dev/api/contact?limit=50

# With jq for formatted output
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://heyimfuaad.is-a.dev/api/contact | jq '.'
```

## Rate Limiting

Contact and chat rate limits use Redis when `REDIS_URL` is set.

**Limits:**
- Contact: 5 submissions per IP address per 24 hours
- Chat: 10 requests per IP address per minute
- If Redis is unset or unreachable, each instance keeps an in-memory counter

**Requirements:**
- Set `REDIS_URL` in the deployed environment for shared limits across instances
- Keep the in-memory fallback for local development and Redis outages

## Endpoint Reference

### GET /api/contact (Authenticated)
Returns all contact submissions.

**Requirements:**
- Authorization header with Bearer token
- Token must match ADMIN_TOKEN environment variable

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| sortBy | string | createdAt | Field to sort by: `createdAt`, `email`, `name` |
| sortOrder | string | desc | Sort direction: `asc`, `desc` |
| limit | number | 100 | Results per page: 1–100 |

**Response (Success - 200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Hello...",
      "createdAt": "2026-04-14T10:30:00Z"
    }
  ],
  "count": 1,
  "query": {
    "sortBy": "createdAt",
    "sortOrder": "desc",
    "limit": 100
  }
}
```

**Response (Unauthorized - 401):**
```json
{
  "error": "Unauthorized. Admin Bearer token required."
}
```

### POST /api/contact (Public)
Submit a new contact form.

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here..."
}
```

**Origin:** browsers must send a matching `Origin` header; missing or foreign origins get `403`

**Rate Limit:** 5 per 24 hours per IP

**Returns (201):**
```json
{
  "message": "Your message has been received. Thank you for reaching out!",
  "id": "submission-uuid"
}
```

### POST /api/ai and GET /api/ai (Authenticated)

Provider-backed assistant generation and runtime-status inspection are admin-only.
The public chat UI uses `/api/chat`, which does not call paid upstream providers.

### POST /api/chat (Public, site data only)

Controls:
- Same-origin only: requests without a matching `Origin` header get `403`
- 10 requests per minute per client IP (Redis when `REDIS_URL` is set, otherwise in memory per instance)
- Zod-validated body: at most 5 messages, `user`/`assistant` roles only, length caps, 16 KB body limit
- Replies come only from site data; questions it doesn't answer get a fixed abstention
- No model runs in production: the TinyLlama experiment flag is ignored when `VERCEL_ENV=production`
- Experiment only: the system prompt is built server-side (clients can't send one), and Ollama calls are capped at 2 concurrent per instance, 15 s first-token and 45 s total timeouts, 150-token output cap, circuit breaker, and upstream cancellation when the visitor disconnects
- Chat UI only renders site-relative and `mailto:` links from replies, so made-up or injected URLs aren't clickable
- `OLLAMA_API_KEY` is sent only from the server to the reverse proxy; Ollama itself must never be publicly reachable

**Requirements:**
- Authorization header with Bearer token
- Token must match ADMIN_TOKEN environment variable

### /api/upload (Authenticated)

Blob upload, list, and delete operations are admin-only.

**Requirements:**
- Authorization header with Bearer token
- Token must match ADMIN_TOKEN environment variable

## Deployment Checklist

- [ ] Generate secure random `ADMIN_TOKEN`
- [ ] Add `ADMIN_TOKEN` to Vercel Environment Variables (Settings > Environment Variables)
- [ ] Verify contact rate limiting behavior in the target deployment
- [ ] Test authentication: `curl -H "Authorization: Bearer $TOKEN" https://yourdomain.com/api/contact`
- [ ] Test AI auth: unauthenticated `POST /api/ai` returns 401; authenticated request returns 200
- [ ] Test chat: `POST /api/chat` with a foreign `Origin` returns 403, and an undocumented question returns `X-Chat-Source: abstain`
- [ ] Test upload auth: unauthenticated `POST /api/upload`, `GET /api/upload`, and `DELETE /api/upload` return 401
- [ ] Test rate limiting with multiple rapid requests
- [ ] Monitor logs for auth failures: `Failed to fetch submissions`
- [ ] Document token securely (password manager, not in code)
- [ ] Set up alerts for 401/429 status codes

## Security Notes

1. **Token Handling**
   - Never commit `ADMIN_TOKEN` to git
   - Use constant-time comparison to prevent timing attacks
   - Rotate token if suspected to be compromised

2. **Rate Limiting**
   - 5 submissions per 24 hours per client IP
   - Uses XFF headers for proxy/CDN scenarios
   - Resets after 24 hours

3. **Input Validation**
   - All inputs validated via Zod schemas
   - HTML sanitization prevents XSS
   - Prisma parameterized queries prevent SQL injection

## Troubleshooting

**401 Unauthorized**
- Verify token is set: `echo $ADMIN_TOKEN`
- Check header format: `Authorization: Bearer <token>`
- Ensure token matches value in environment

**429 Too Many Requests**
- Wait 24 hours from first submission
- Token-based, not request-based limiting
- Check client IP isn't being shared (corporate proxy, VPN)

**Redis Connection Issues**
- Set `REDIS_URL` for shared cache and rate limits
- If Redis is down, the app falls back to in-memory stores on each instance
