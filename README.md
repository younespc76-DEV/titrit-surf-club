# TITRIT SURF CLUB (ⵜⵉⵜⵔⵉⵜ) — Taghazout, Morocco

**Follow your star. Ride your wave.**  
An Atlantic escape with an Amazigh soul — complete Next.js App Router, GSAP, Three.js/React Three Fiber, `next-intl` (EN / FR / AR RTL), and Supabase full-stack web platform.

> **Current Status:** Pre-launch mode (`SITE_MODE=prelaunch` by default). All hostel interior visuals are explicitly labeled as illustrative architectural concepts, live payments are disabled, and reservation flows operate as non-binding Reservation Interest inquiries until verified opening details are configured.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000` (English), `http://localhost:3000/fr` (French), or `http://localhost:3000/ar` (Arabic RTL).

---

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run typecheck` | Run strict TypeScript verification (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across codebase |
| `npm run test` | Run Vitest unit & API integration tests |
| `npm run test:e2e` | Run Playwright E2E, responsive, RTL & accessibility tests |
| `npm run format:check` | Check Prettier formatting |

---

## Key Documentation

- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) — Architecture & phase blueprint
- [TASKS.md](./TASKS.md) — Project delivery tracker
- [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md) — Proposed logo system, colors, typography & usage rules
- [ASSETS.md](./ASSETS.md) — Complete licensing, attribution & concept-labeling registry
- [docs/DATABASE.md](./docs/DATABASE.md) — Relational PostgreSQL schema, RLS & transactional booking RPC
- [docs/ADMIN_SETUP.md](./docs/ADMIN_SETUP.md) — Secure initial Owner provisioning (no hardcoded passwords)
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Complete Ubuntu + Nginx + systemd/PM2 + HTTPS + Docker deployment guide
- [TEST_REPORT.md](./TEST_REPORT.md) — Verified automated tests, screenshots & real Lighthouse benchmarks
