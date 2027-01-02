# Design and Architecture Remediation Implementation Plan

> **For agentic workers:** Execute task-by-task. Each task ends with typecheck or the listed tests, a local commit, and a fast-forward merge into `main`. Do not push.

**Goal:** Close the 2 Jan 2027 design and architecture audit so the public site has one identity model, one visual language, honest media, and fewer leftover runtime surfaces.

**Architecture:** Keep `/profile` as the professional canonical person page, `/about` as the personal story, and `/lore` as the long-form story. Permanently redirect the unlinked `/fuaad` island to `/profile`. Unify CTAs on the existing `.button` CSS. Make project facts, certifications, and RIZZK copy describe the live native tool. Align case studies onto one template and rename Goblin leftovers.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, Vitest, Playwright, pnpm 10.30.3.

## Global Constraints

- Work from the current dirty working tree after one checkpoint commit of the prior uncommitted fixes.
- Branch: `fix/design-architecture-audit`. Merge each verified increment into local `main`. Do not push. Do not deploy.
- Do not invent photos, metrics, employers, or origin-story details.
- Canonical origin line: Saudi raised / born and raised in Jeddah, now Atlanta-based.
- `/profile` remains JSON-LD Person URL.
- Public chat stays on `/api/chat`. Do not expose paid providers.
- Verify UI changes in the browser on `http://localhost:3000` (IPv6-safe). Playwright default port stays 3200.
- Tests: `pnpm typecheck`, `pnpm lint`, `pnpm test`. Run targeted Playwright after IA and case-study changes.
- Teach-while-coding is for the final report; keep commits focused.

## Locked decisions

| Topic | Decision |
| --- | --- |
| `/fuaad` | Permanent redirect to `/profile`. Drop from sitemap and smoke 200-lists. Add a redirect assertion. |
| `/about` | Keep. Link from home context section, profile, footer, and nav if space allows. Footer currently has About and omits Profile — add Profile. |
| Photos | Stop serving `lore-11.jpg`. Recaption remaining photos honestly. Use the professional portrait as the identity photo. |
| Buttons | Production CTAs use `.button` / `.button-primary` / `.button-secondary`. `components/Button.tsx` becomes a thin wrapper around those classes. |
| RIZZK | Historical Streamlit origin is allowed in approach/history. Live description, tech chips, screenshots, and cards describe the native TypeScript tool. |
| Case studies | One shared `CaseStudy` template. Ayah keeps architecture/observability sections via project data. Rename Goblin files. |
| Content | CV certifications read Intuit/PTIN from `credentials.ts` plus the two LinkedIn Learning lines already on the CV. CV approach text must not say “walkthrough below”. Home shows every featured project except the Ayah flagship. |
| Ops | Health reports blog readability. Mock-ai gets origin + rate limit like chat. Remove leftover `.cjs` PDF scripts, `simple-test.js`, unused `framer-motion`. Update stale docs. |

## File map

- Photos: `data/aboutPhotos.ts`, `app/about/page.tsx`, `app/lore/page.tsx`, `public/lore-11.jpg`, `data/media-assets.test.ts`, `app/about/page.test.tsx`, `app/lore/page.test.tsx`
- IA: `components/Navbar.tsx`, `components/Footer.tsx`, `app/page.tsx`, `app/profile/page.tsx`, `app/sitemap.ts`, `next.config.ts`, `e2e/smoke.spec.ts`, `e2e/design.spec.ts`, `components/Footer.test.tsx`, `app/page.test.tsx`
- Buttons: `components/Button.tsx`, `components/BlogCTA.tsx`, `components/ContactForm.tsx`, `app/not-found.tsx`
- RIZZK: `data/projects.ts`, `data/resume.ts`, `data/site_content.ts`, `data/portfolio_knowledge.ts`, `components/ProjectCard.tsx`, `app/cv/page.tsx`, `app/resume/page.tsx`, `scripts/capture-rizzk-screenshot.ts`, `public/rizzk-*.png`
- Case studies: `components/case-study/*`, `app/portfolio/[slug]/page.tsx`
- Content: `data/cv.ts`, `data/credentials.ts`, `app/page.tsx`
- Chat/chrome: `components/chat/ChatBox.tsx`, `app/lore/page.tsx`, resume/cv token classes, contact heading
- Ops: `app/api/health/route.ts`, `app/api/mock-ai/route.ts`, `lib/blog.ts`, docs, leftover scripts, `package.json`

---

### Task 0: Checkpoint

**Files:** entire current dirty tree.

- [x] Create branch `fix/design-architecture-audit`
- [x] Commit current uncommitted lint/runtime fixes as the baseline
- [x] Merge checkpoint to local `main`

### Task 1: Honest photos

**Files:** listed above.

- [x] Failing tests: alts must not claim portraits of Fuaad for concert/cat photos; `lore-11.jpg` must not be referenced; about page must not say photos are deferred
- [x] Replace `aboutPhotos` with portrait + honest scene photos
- [x] Remove `public/lore-11.jpg` from the public folder
- [x] Lore gallery: only the first image is `priority`
- [x] `pnpm test data/media-assets.test.ts app/about/page.test.tsx app/lore/page.test.tsx`
- [x] Commit and merge

### Task 2: Identity IA

- [x] Failing tests: footer links Profile; home about link goes to `/about`; sitemap omits `/fuaad`; Next redirect `/fuaad` → `/profile`
- [x] Implement nav/footer/home/profile/about cross-links
- [x] Redirect `/fuaad`, keep `app/fuaad/page.tsx` unused or delete after redirect (prefer delete page after redirect so the island cannot render)
- [x] Point chat fallback “about” links at `/about` or `/profile` consistently (`/profile` for professional, `/about` for personal)
- [x] Commit and merge

### Task 3: Button unification

- [x] Make `Button` emit `.button` classes
- [x] ContactForm submit, BlogCTA, 404 secondary use `.button`
- [x] Browser-check contact, blog, 404
- [x] Commit and merge

### Task 4: RIZZK honesty

- [x] Update description/tech/image alts/approach for native live demo; keep Streamlit as history
- [x] Point capture script at `http://localhost:3000/tools/rizzk` and recapture
- [x] ProjectCard/CV/resume: internal live links stay in-app
- [x] Home featured row includes GradeM8 (also Task 6 if not done here)
- [x] Browser-check home card and RIZZK case study
- [x] Commit and merge

### Task 5: Case studies

- [x] Rename Goblin components to CaseStudy / ArchitectureDiagram / RoutingSequence
- [x] Use the shared template for every project; Ayah-only blocks stay data-gated
- [x] Shared h1 scale, TOC order Overview → Demo → Problem → Tech stack
- [x] Unit test the slug page for a non-Ayah project and Ayah
- [x] Commit and merge

### Task 6: Content source of truth

- [x] CV certifications composed from `credentials.ts`
- [x] CV approach sanitizer strips “walkthrough below”
- [x] RIZZK resume tech matches projects
- [x] Origin story uses Jeddah/Saudi raised everywhere public
- [x] Commit and merge

### Task 7: Chrome and a11y

- [x] Chat dialog sets `inert` on background, matching Navbar
- [x] Contact uses PageHeader
- [x] Resume/CV keep document layout but use token colors where cheap
- [x] Deduplicate the worst `.surface` / `.contact-panel` repeats if safe
- [x] Browser-check chat on mobile home
- [x] Commit and merge

### Task 8: Ops and leftovers

- [x] Health checks `content/blog` and returns 503 if unreadable; document `/api/health`
- [x] Mock-ai origin + rate limit; update tests with Origin header
- [x] `lib/blog.ts` stops mkdir on read
- [x] Delete leftover `.cjs` generators and `simple-test.js`
- [x] Remove unused `framer-motion`
- [x] Refresh STRUCTURE.md / setup.md generate instructions
- [x] `pnpm typecheck && pnpm lint && pnpm test`
- [x] Commit and merge

## Verification

- [x] Unit/lint/typecheck after each module
- [x] Browser: home, about, lore, profile, portfolio, rizzk case study, tools/rizzk, contact, blog, 404, mobile menu, chat
- [x] Playwright smoke for redirects and core routes when the suite can run
