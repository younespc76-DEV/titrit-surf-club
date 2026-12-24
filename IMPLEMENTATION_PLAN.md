# TITRIT SURF CLUB — Implementation Plan

**Brand:** TITRIT SURF CLUB (Amazigh: **ⵜⵉⵜⵔⵉⵜ** — *"star"* in Tamazight)  
**Location:** Taghazout, Morocco (Future Project — Default `SITE_MODE=prelaunch`)  
**Primary Slogan:** *"Follow your star. Ride your wave."*  
**Secondary Slogans:** *"Come for the waves. Stay for the people."* · *"An Atlantic escape with an Amazigh soul."* · *"More than a surf camp."* · *"Find your rhythm."* · *"Your next adventure starts here."*

---

## 1. Strategic & Architectural Overview

TITRIT SURF CLUB is designed as an Awwwards-level editorial hospitality & surf culture web platform built with a production-grade full-stack architecture that cleanly separates **Pre-Launch Mode** (`SITE_MODE=prelaunch`, default) from **Live Operational Mode** (`SITE_MODE=live`).

### Core Business Integrity Guardrails
- **No fabricated operational data**: Never invent an opening date, confirmed hostel address, room inventory count, verified pricing, reviews, instructor bios/certifications, or real hostel interior photos.
- **Explicit concept labeling**: All accommodation interiors, packages, and gallery visuals produced prior to opening are transparently labeled as illustrative architectural/brand concepts.
- **Pre-launch mode enforcement**: Live payments and confirmed bookings are disabled at both UI and API layers when `SITE_MODE=prelaunch`; visitors submit clearly labeled **Reservation Interest**, **Opening Announcement**, and **Contact** inquiries.
- **Owner-controlled transition**: Switching to `live` mode is gated via the authenticated Admin Configuration panel (`site_settings`) and requires verified business details.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) + React + TypeScript (`strict: true`) | SSR/SSG, localized routing, API Route Handlers, Image optimization |
| **Styling** | Tailwind CSS + Custom CSS Design Tokens | Coastal editorial typography, Atlantic/Sand/Terracotta/Gold palette, RTL support |
| **Internationalization** | `next-intl` | Full EN (default), FR, AR (RTL) translations, localized metadata & hreflang |
| **Motion** | GSAP + ScrollTrigger + Lenis + `motion` (React) | Brand intro, staggered reveals, parallax, SVG waves, horizontal storytelling, reduced-motion safe |
| **3D / WebGL** | Three.js + React Three Fiber + Drei | Lazy-loaded interactive custom TITRIT GLB surfboard + static WebP fallback |
| **Icons** | `lucide-react` + bespoke geometric Amazigh/star SVG icons | Clean, consistent minimal iconography |
| **Backend & DB** | Next.js Route Handlers + Supabase (PostgreSQL, Auth, Storage, RLS) | Relational schema, transactional booking RPCs, role-based access control |
| **Validation & Forms** | Zod + React Hook Form | Shared client/server validation, spam protection, rate limiting |
| **Testing & QA** | Vitest, Playwright, ESLint, Prettier, Lighthouse, axe-core | Unit, integration, E2E, visual QA screenshots, WCAG 2.2 AA, Core Web Vitals |
| **Deployment** | Ubuntu Server + Nginx + Node.js LTS + PM2/systemd + Let's Encrypt + Docker | Complete self-hosted Linux production deployment stack |

---

## 3. Visual Identity & Art Direction

### Color System
- **Atlantic Blue:** `#123F49` (primary brand depth, ocean anchors, dark interactive elements)
- **Warm Sand:** `#F5EFE4` (editorial canvas, sun-baked warmth)
- **Terracotta:** `#C66B43` (Moroccan earth accents, hover states, highlights)
- **Starlight Gold:** `#E9B65C` (Titrit star motif, prestige accents, night transitions)
- **Midnight Blue:** `#17252B` (cinematic intro, night sky CTA, primary ink)
- **Off White:** `#FAF8F3` (high-contrast reading surface, crisp spacing)

### Typography
- **Editorial Headings:** `Playfair Display` (expressive serif, high contrast, oversized scale)
- **UI & Body:** `Manrope` (geometric humanist sans-serif)
- **Arabic Script:** `Noto Sans Arabic` (clean modern Arabic legibility in RTL)
- **Amazigh Script:** `Noto Sans Tifinagh` (authentic `ⵜⵉⵜⵔⵉⵜ` rendering across platforms)

### Logo Suite (`public/branding/`)
Proposed brand identity pending owner approval and trademark checks:
- Original four-point Titrit star intersecting minimalist Atlantic wave arcs and Amazigh diamond geometry.
- Full deliverables: Primary, Horizontal, Vertical, Icon-only, Monochrome, Light, Dark — in both **SVG** and **transparent PNG**, plus Favicon (`icon.svg`, `favicon.ico`, `apple-touch-icon.png`), Social Avatar, and Open Graph image (`og-image.png`).
- Documented in `BRAND_GUIDELINES.md`.

---

## 4. Multilingual Route Architecture (`[locale]` = `en` | `fr` | `ar`)

- `/` — Signature 15-section cinematic homepage
- `/stay` & `/stay/[slug]` — Configurable accommodation concepts (Shared Dormitories, Private Double, Twin, Premium Private, Communal Spaces, Rooftop Terrace)
- `/surf` — Surf Club hub
- `/surf/lessons` — Beginner lessons & intermediate coaching
- `/surf/rentals` — Surfboards & wetsuits
- `/surf/guiding` — Advanced Taghazout & coast surf guiding
- `/packages` & `/packages/[slug]` — 6 configurable surf escape concepts
- `/experiences` — Lifestyle, Moroccan gastronomy, yoga, excursions
- `/explore` — Verified Taghazout & Atlantic coast guide with interactive destination map (Taghazout Beach, Anchor Point, Panorama Beach, Hash Point, Banana Beach, Tamraght, Imsouane, Paradise Valley, Agadir)
- `/gallery` — Masonry visual gallery with category filters, lightbox, keyboard/swipe controls & concept/real badges
- `/about` — Brand story, Amazigh heritage (`ⵜⵉⵜⵔⵉⵜ`), values & pre-launch roadmap
- `/journal` & `/journal/[slug]` — Editorial SEO journal (6 verified articles)
- `/booking` — 8-step reservation engine (pre-launch interest mode & live transactional booking architecture)
- `/contact` — Contact form, pre-launch inquiry channels, dynamic configured social/WhatsApp links
- `/faq` — Animated accessible FAQ accordion covering 10 core topics
- `/privacy` & `/terms` — Templates aligned with Moroccan Law 09-08 (CNDP) and international privacy standards (clearly marked for legal counsel review)
- `/admin` — Authenticated RBAC admin dashboard (Overview, Bookings, Calendar, Guests, Accommodations, Availability, Surf Services, Rentals, Packages, Pricing/Seasonal, Gallery, Content, Newsletter, Messages, Opening Interest, Site Configuration & Audit Logs)
- Custom `not-found.tsx` (404) and `error.tsx` pages.

---

## 5. Backend, Security & Payment Architecture

- **Supabase PostgreSQL Schema** (`supabase/migrations/0001_initial_schema.sql` + `0002_rls_and_functions.sql` + `supabase/seed.sql` dev-only): All 29 relational tables with PK/FK constraints, indexes, triggers, audit logging, and strict Row Level Security.
- **Transactional Booking RPC**: PostgreSQL `create_booking_transactional` function with `SELECT ... FOR UPDATE` availability locking to prevent double bookings and server-side price recalculation (never trusting client calculations).
- **Extensible Payment Interface** (`src/lib/payments/`): Provider-agnostic adapter supporting future Moroccan payment gateways (e.g., CMI / local licensed PSP), international eligible providers, and payment-on-arrival, with webhook HMAC verification, idempotency keys, and refund tracking. Disabled by default in pre-launch mode.
- **Security**: CSP & security headers in `next.config.ts`, Zod validation on every route, IP rate limiting, honeypot spam protection, explicit consent flags for marketing emails, server-side RBAC enforcement, zero exposed secrets.

---

## 6. Phased Execution & Quality Gates

1. **Phase 1 — Discovery:** Environment audit, verified Taghazout facts, Git init, `IMPLEMENTATION_PLAN.md`, `TASKS.md`.
2. **Phase 2 — Branding & Assets:** Bespoke SVG/PNG logo suite, `BRAND_GUIDELINES.md`, original AI-generated editorial concept photography (converted to optimized WebP/AVIF), lightweight looping hero video via FFmpeg, custom sculpted `.glb` 3D TITRIT surfboard + static fallback, `ASSETS.md`.
3. **Phase 3 — Frontend Foundation:** Next.js App Router + strict TS + Tailwind v4 + `next-intl` (EN/FR/AR RTL) + centralized business config (`src/config/site.ts`) + design system UI primitives + Navigation & Footer.
4. **Phase 4 — Homepage:** All 15 bespoke editorial sections with authentic copy and transparent pre-launch framing.
5. **Phase 5 — Motion & 3D:** GSAP + ScrollTrigger + Lenis + Star-to-Wave session-once intro + R3F lazy-loaded GLB surfboard + static/reduced-motion fallbacks.
6. **Phase 6 — Secondary Pages:** All 20+ routes with distinct editorial layouts, verified Taghazout map, interactive gallery lightbox, 8-step booking wizard, 6 journal articles, FAQ, legal templates.
7. **Phase 7 — Backend & DB:** Complete SQL migrations, RLS policies, transactional RPCs, API route handlers, payment provider interface, email templates, graceful fallback reporting when Supabase env vars are unconfigured.
8. **Phase 8 — Admin Dashboard:** Supabase Auth login, RBAC enforcement, management views for every operational module, prelaunch/live switch, setup guide without hardcoded passwords.
9. **Phase 9 — QA & Visual Refinement:** TypeScript check, ESLint, Vitest unit/integration tests, Playwright E2E + responsive matrix (320px–1920px) + accessibility audit + real Lighthouse measurements + browser screenshots of all key views + iterative visual polish.
10. **Phase 10 — Production & Deployment:** Verified `next build`, Docker support, `DEPLOYMENT.md` for Ubuntu + Nginx + PM2/systemd + Let's Encrypt, `README.md`, `TEST_REPORT.md`.
