# Fuaad Portfolio

Production portfolio for Fuaad Abdullah — project case studies with verified numbers, résumé delivery, and one profile page routed for customers, employers, and schools.

![Portfolio homepage hero](docs/images/hero.webp)

**Live:** https://heyimfuaad.is-a.dev
**Case study:** https://heyimfuaad.is-a.dev/portfolio/personal-portfolio-site

## Problem

A résumé alone can't show how projects were built or what they actually achieved, and different audiences (customers, employers, schools) need different proof. The site had to present engineering and fintech work with honest, checkable numbers — self-reported figures labeled, never inflated.

## What I built

- Next.js App Router site with project case studies (`data/projects.ts` as the single content source), services, blog (MDX), and résumé page with downloadable PDF
- Audience routing: one `/profile` page with customers / employers / schools sections
- Public portfolio chat (`/api/chat`) that answers from site data, plus an authenticated admin API (`/api/ai`) with published OpenAPI docs
- Contact endpoint with security tests; Playwright E2E route smoke checks
- Deployed on Vercel at heyimfuaad.is-a.dev

Stack: Next.js, React, TypeScript, Tailwind CSS, MDX, Prisma, Vercel.

![Project index and case-study cards](docs/images/feature-01.webp)
![Resume page with downloadable PDF flow](docs/images/feature-02.webp)

## What I measured

- Lighthouse (homepage, mobile, local production build, Dec 31, 2026): accessibility 100/100, performance 76/100, LCP 1.0s, CLS 0, TBT 1,190 ms. The dated audit JSON is published with the project results on the live site.
- E2E scope: route smoke checks for the public pages, case studies, and blog posts; contact happy-path with mocked `/api/contact`; résumé/CV PDF link and response validation.

## Limits

- Lighthouse figures are lab audits of a local production build, not field data from real visitors.
- Case-study metrics are only as strong as their labels: delivery-scope counts, self-reported estimates, and audit results are marked as such on each page.
- Solo-maintained; content updates ship with the code, so the site can lag behind the work it describes.

## Quickstart

```bash
corepack pnpm install
corepack pnpm dev
```

## Quality checks

```bash
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm test
```

## E2E tests (Playwright)

```bash
corepack pnpm exec playwright install chromium
corepack pnpm e2e
```

Stop `pnpm dev` first. Next.js will not start a second dev server in this directory. Local e2e defaults to port `3200` (`PLAYWRIGHT_PORT` overrides it) so it does not reuse whatever is already bound to `3000`.

Optional debug commands:

```bash
corepack pnpm e2e:headed
corepack pnpm e2e:ui
corepack pnpm e2e:report
```

## Key routes

- `/` home
- `/portfolio` project index
- `/resume` resume page
- `/api/chat` public portfolio assistant
- `/api/ai` authenticated provider-backed assistant/admin endpoint
- `/api/contact` contact endpoint

## Docs

- [Architecture](docs/architecture.md)
- [Setup](docs/setup.md)
- [Impact](docs/impact.md)
- [External API Guide](docs/API.md)
- [OpenAPI Spec](docs/openapi.yaml)

## Contact

- Professional inquiries: https://heyimfuaad.is-a.dev/contact
- LinkedIn: https://www.linkedin.com/in/fuaadabdullah
