# TITRIT SURF CLUB — Production Deployment Guide (Netlify)

This guide covers deploying the **TITRIT SURF CLUB (`ⵜⵉⵜⵔⵉⵜ`)** Next.js 16 App Router application directly to **Netlify via Netlify CLI** (without GitHub) — or optionally via a private Git repository — while preserving full server-side rendering (SSR), `next-intl` multilingual routing (`en`, `fr`, `ar` RTL via Edge-runtime `src/middleware.ts`), all 9 API Route Handlers, Supabase integration, GSAP animations, Three.js 3D surfboard, media assets, and **Pre-Launch Mode (`SITE_MODE=prelaunch`)**.

> [!IMPORTANT]
> **Do NOT enable `output: "export"` or add a catch-all `/* -> /index.html` SPA redirect.**
> This application uses Next.js 16 App Router with Edge-runtime `src/middleware.ts` locale routing and 9 dynamic API Route Handlers (`/api/*`). Netlify automatically injects its modern OpenNext-based Next.js Runtime (`v5+`) at build time — zero static export conversion is needed or desired.

---

## 1. Detected Architecture & Netlify Compatibility Summary

| Layer | Detected Implementation | Netlify Runtime Support |
| --- | --- | --- |
| **Framework** | Next.js `16.5.3` (App Router, Turbopack) + React `19.3.1` + TypeScript `5.9.3` | Native OpenNext-based Next.js Runtime (`@netlify/plugin-nextjs` v5.16.13, auto-managed by Netlify) |
| **Node.js Runtime** | Pinned to **Node.js 24 LTS** via `netlify.toml` (`NODE_VERSION = "24"`), `.nvmrc`, and Netlify env vars | Fully supported (`next@16` requires Node `>=20.9.0`; Node 24 LTS recommended on Netlify) |
| **Multilingual Routing** | `next-intl` `4.17.5` (`en`, `fr`, `ar` RTL) via Edge-runtime `src/middleware.ts` (excludes `api`, `_next`, `.netlify`, `_netlify`, honors `x-nf-next-middleware: skip`) | Compiled cleanly to Netlify Edge Function (`___netlify-edge-handler-middleware`) on Windows & Linux |
| **Compression** | `compress: false` in `next.config.ts` | Netlify Edge CDN handles Brotli/gzip automatically, preventing Edge Middleware `content-encoding` decode mismatches |
| **API Route Handlers** | 9 dynamic endpoints under `src/app/api/**` (`/health`, `/interest`, `/booking`, `/availability`, `/contact`, `/newsletter`, `/admin/overview`, `/admin/settings`, `/payments/webhook`) | Executed as Netlify Serverless Function (`___netlify-server-handler`) |
| **Backend & Auth** | Supabase (`@supabase/supabase-js` + `@supabase/ssr`) + PostgreSQL RLS + `create_booking_transactional` RPC | Fully compatible over HTTPS from Netlify Functions & browser |
| **Animations & 3D** | GSAP `3.15.1` + Lenis `1.3.32` + Motion `15.0.3` + Three.js `0.188.0` / R3F `9.8.2` + `public/models/titrit-surfboard.glb` (103 KB) | Client-side hydrated with `prefers-reduced-motion` & WebGL static fallback |
| **Media & Assets** | 20 optimized WebP images (29–357 KB), WebM/MP4 hero video (1.06 / 1.15 MB), SVG/PNG brand suite | Served from Netlify Edge CDN with `immutable` 1-year cache headers |
| **Pre-Launch Safety** | `SITE_MODE=prelaunch` & `NEXT_PUBLIC_SITE_MODE=prelaunch` & `PAYMENT_LIVE_ENABLED=false` | Enforced in code defaults, Netlify production env vars, and API guards (`/api/booking` returns HTTP `409`) |

---

## 2. Direct Deployment via Netlify CLI (No GitHub Required)

### Why `src/middleware.ts` (Edge Runtime) Instead of `src/proxy.ts`
In Next.js `16.5.3`, `src/proxy.ts` compiles to the **Node.js middleware runtime** (`functions-config-manifest.json` → `"/_middleware"`). On Windows, `@netlify/plugin-nextjs` `v5.16.13` packages Node.js middleware via a Deno CJS virtual loader (`edge-runtime/lib/cjs.ts`) that passes a Windows `C:/...` path into `pathToFileURL(filepath, { windows: false })`, duplicating the workspace path and causing `Cannot find module './chunks/[turbopack]_runtime.js'` / `'./webpack-runtime.js'`.

Next.js 16 explicitly retains `src/middleware.ts` for Edge-runtime middleware, which `@netlify/plugin-nextjs` bundles natively on Windows and Linux without touching `cjs.ts`.

### Secure Build & Deploy Wrapper (Prevents `.env.local` Packaging)
`@netlify/plugin-nextjs` globs `.env*` files from the working directory during local `netlify build`. To ensure `.env.local` is **never** bundled into `.netlify/functions/___netlify-server-handler.zip` and that Netlify's configured environment variables are used instead, run builds and deploys with `.env.local` temporarily isolated:

```powershell
# PowerShell (Windows) — Draft Preview Deploy (safe, non-production)
$moved = $false
try {
  if (Test-Path ".env.local") { Move-Item ".env.local" ".env.local.bak-deploy" -Force; $moved = $true }
  npx.cmd netlify build --context production
  if ($LASTEXITCODE -eq 0) {
    npx.cmd netlify deploy --no-build --message "TITRIT SURF CLUB preview"
  }
} finally {
  if ($moved -and (Test-Path ".env.local.bak-deploy")) { Move-Item ".env.local.bak-deploy" ".env.local" -Force }
}
```

```powershell
# PowerShell (Windows) — Production Deploy (after owner approval)
$moved = $false
try {
  if (Test-Path ".env.local") { Move-Item ".env.local" ".env.local.bak-deploy" -Force; $moved = $true }
  npx.cmd netlify build --context production
  if ($LASTEXITCODE -eq 0) {
    npx.cmd netlify deploy --no-build --prod --message "TITRIT SURF CLUB pre-launch production"
  }
} finally {
  if ($moved -and (Test-Path ".env.local.bak-deploy")) { Move-Item ".env.local.bak-deploy" ".env.local" -Force }
}
```

> [!WARNING]
> **Git Continuous Deployment Conflict & Project Visibility:**
> - If a GitHub repository is still connected to the Netlify project (`titritsurfclub`), pushing to its production branch will silently overwrite a manual `netlify deploy --prod`. Disconnect the repo in **Project configuration → Build & deploy → Continuous deployment** or **Lock** auto-publishing under **Deploys** if deploying exclusively via CLI.
> - New projects on Netlify's Credit-based Free plan default to **Private** visibility (requiring Netlify team sign-in to view preview/production URLs). To make the site publicly accessible once ready, publish a production deploy and update **Project configuration → General → Project visibility** in `app.netlify.com`.

---

## 3. Optional — GitHub Repository Setup (If Adopting Git CD Later)

### A. Create the Empty Private Repository on GitHub
1. Go to [https://github.com/new](https://github.com/new).
2. Set **Repository name** to: `titrit-surf-club`
3. Select **Private**.
4. Leave **"Add a README file"**, **".gitignore"**, and **"Choose a license"** **UNCHECKED** (this project already has complete Git history and files).
5. Click **Create repository**.

### B. Push From Your Local Machine
Replace `<YOUR_GITHUB_USERNAME>` with your GitHub username (or organization name).

Check your current branch first (this project currently uses `master` as its active branch):

```bash
git status
git branch -a
```

Option 1 — Push using **`main`** (GitHub's modern default branch name — recommended):

```bash
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/titrit-surf-club.git
git push -u origin main
```

Option 2 — Keep **`master`** as the production branch (if you prefer not renaming):

```bash
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/titrit-surf-club.git
git push -u origin master
```

*(Optional)* If you also want to push your saved design snapshot branches (`concept1` and `concept2`):

```bash
git push origin concept1 concept2
```

> [!CAUTION]
> Verify before pushing that `.env.local` is **never** staged (`git status` must not show `.env.local`). It is excluded by `.gitignore`.

---

## 3. Step 2 — Import & Configure in `app.netlify.com`

1. Sign in to [https://app.netlify.com](https://app.netlify.com).
2. Click **Add new project** (or **Add new site**) → **Import an existing project**.
3. Choose **Deploy with GitHub**, authorize Netlify to access your **private** `titrit-surf-club` repository, and select `<YOUR_GITHUB_USERNAME>/titrit-surf-club`.
4. Confirm the build settings (Netlify reads these automatically from `netlify.toml`, verify they match):

| Netlify Setting | Exact Value |
| --- | --- |
| **Branch to deploy** | `main` (or `master` if you kept `master`) |
| **Base directory** | *(leave blank / root)* |
| **Build command** | `npm run build` |
| **Publish directory** | `.next` |
| **Functions directory** | *(leave blank — managed automatically by Netlify Next.js Runtime)* |
| **Node.js version** | `24` (auto-applied from `netlify.toml`, `.nvmrc`, and Netlify env vars) |

5. **Before clicking Deploy**, expand **Environment variables** (or configure them immediately afterward in **Project configuration → Environment variables**) using Section 4 below.
6. Click **Deploy titrit-surf-club**.

---

## 4. Step 3 — Netlify Environment Variables

Configure these under **Project configuration → Environment variables** in `app.netlify.com`:

### Required for Pre-Launch Deployment (Minimum to Go Live Safely)

| Variable | Value (Pre-Launch) | Scopes / Visibility | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-site-name.netlify.app` (or `https://yourdomain.com`) | All scopes (Public) | Used for canonical tags, `sitemap.xml`, `robots.txt`, and Open Graph URLs. Update after connecting a custom domain and redeploy. |
| `NEXT_PUBLIC_SITE_MODE` | `prelaunch` | All scopes (Public) | Controls client-side pre-launch UI, concept badges, and waitlist flow. |
| `SITE_MODE` | `prelaunch` | Functions / Runtime | Server-side guard locking `/api/booking` (`HTTP 409`) and payments. |
| `PAYMENT_LIVE_ENABLED` | `false` | Functions / Runtime | Keeps online payments disabled until owner approval. |

### Required to Persist Forms & Enable `/admin` (Supabase Backend)

Without these three variables, the site still builds, renders, and validates forms cleanly in preview mode, **but submissions will not be persisted to PostgreSQL and `/admin` will remain locked (`HTTP 503`)**.

| Variable | Value | Scopes / Visibility | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<project-ref>.supabase.co` | All scopes (Public) | Found in Supabase Dashboard → Project Settings → API. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `<your-supabase-anon-key>` | All scopes (Public) | Safe public anon key protected by PostgreSQL Row Level Security. |
| `SUPABASE_SERVICE_ROLE_KEY` | `<your-supabase-service-role-key>` | **Secret** (Functions & Runtime only — NEVER expose in browser) | Used only in server Route Handlers (`/api/interest`, `/api/contact`, `/api/newsletter`, `/api/booking`). |

### Optional Business Channels & Settings (Leave Unset Until Confirmed)

Any unset contact/social variable is automatically hidden in the header, footer, and Contact page:

- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_CONTACT_PHONE`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code, e.g. `2126XXXXXXXX`)
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_TIKTOK_URL`
- `NEXT_PUBLIC_YOUTUBE_URL`
- `NEXT_PUBLIC_ENABLE_MULTI_CURRENCY` (`false`)
- `NEXT_PUBLIC_ANALYTICS_ENABLED` (`false`)
- `RATE_LIMIT_MAX_REQUESTS` (`30`)
- `RATE_LIMIT_WINDOW_MS` (`60000`)

### Reserved for Future Operational / Live Mode Only (Keep Disabled for Pre-Launch)

- `PAYMENT_PROVIDER=none`
- `PAYMENT_MERCHANT_ID`, `PAYMENT_API_SECRET`, `PAYMENT_WEBHOOK_SECRET`
- `EMAIL_PROVIDER=none`, `EMAIL_FROM_ADDRESS`, `EMAIL_API_KEY`
- `ADMIN_SESSION_COOKIE_SECRET`

---

## 5. Step 4 — Supabase Setup for Netlify Production

If connecting a live Supabase project:

1. Create a Supabase project in the closest region to Morocco/Europe (e.g., **EU West — Paris / Frankfurt / Ireland**).
2. Run the SQL migrations in order via Supabase SQL Editor or `supabase db push`:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_and_functions.sql`
   - *(Do **NOT** run `supabase/seed.sql` in production — it contains development-only sample records.)*
3. In **Supabase Dashboard → Authentication → URL Configuration**:
   - Set **Site URL** to your Netlify production URL (e.g., `https://your-site.netlify.app` or `https://titritsurfclub.com`).
   - Add **Redirect URLs**: `https://your-site.netlify.app/**` (and your custom domain when attached).
4. Provision the first Owner admin account following [`docs/ADMIN_SETUP.md`](./docs/ADMIN_SETUP.md) (no hardcoded passwords).
5. Trigger a fresh deploy in Netlify (**Deploys → Trigger deploy → Clear cache and deploy site**) after adding the Supabase environment variables so Next.js picks up `NEXT_PUBLIC_SUPABASE_*` in client bundles.

---

## 6. Post-Deploy Verification Checklist on Netlify

After the first Netlify deployment completes, verify every endpoint on your live `https://<site>.netlify.app` URL:

1. **Health & Pre-Launch Mode Check:**
   - Open `https://<site>.netlify.app/api/health`
   - Confirm JSON returns `"status": "ok"`, `"brand": "TITRIT SURF CLUB"`, `"siteMode": "prelaunch"`, `"paymentsEnabled": false`, and `"databaseConfigured": true` (once Supabase env vars are added).
2. **Pre-Launch Booking Guard Check:**
   - `POST /api/booking` must return `409` (`PRELAUNCH_MODE_ACTIVE`).
   - `/booking` must show the pre-launch banner and submit to `/api/interest` returning an `INT-*` reference code.
3. **Multilingual & RTL Routing (`src/middleware.ts`):**
   - `/` (English), `/fr` (French), `/ar` (Arabic RTL with `dir="rtl"`).
   - Switch languages in the header and confirm smooth navigation across `/stay`, `/surf`, `/packages`, `/explore`, `/gallery`, `/journal`, `/contact`.
4. **Animations, 3D Surfboard & Media Assets:**
   - Confirm hero video (`/videos/hero-atlantic.webm` / `.mp4`) loads muted with pause control on desktop.
   - Scroll to Section 04 and confirm the 3D surfboard (`/models/titrit-surfboard.glb`) loads with zero CSP or 404 errors in DevTools Console, and that **Toggle Static View** shows `/images/surfboard-static.webp`.
5. **Admin Protection:**
   - Open `/en/admin` and verify unauthenticated requests to `/api/admin/overview` return `401` (with Supabase configured) or `503` (before Supabase is configured).
6. **SEO Endpoints:**
   - Verify `/sitemap.xml` and `/robots.txt` reference your real HTTPS Netlify/custom domain (never `localhost:3000`).

---

## 7. Production Architecture Notes for Netlify Serverless

- **Rate Limiting (`src/lib/security/rate-limit.ts`):** Uses Netlify's verified `x-nf-client-connection-ip` edge header first, with an in-memory per-instance bucket limiter. In Netlify Functions, each serverless container holds its own memory across warm invocations, which provides basic burst protection during pre-launch. Before high-traffic **Live Mode**, consider upgrading to a shared store (e.g., Upstash Redis or a Supabase Postgres rate-limit table) or Netlify Enterprise Rate Limiting.
- **Custom Domain & HTTPS:** In `app.netlify.com` → **Domain management → Add custom domain**, attach your domain, point DNS (`A` / `CNAME` or Netlify DNS), wait for automatic Let's Encrypt TLS issuance, update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com`, and redeploy so `sitemap.xml` and canonical tags update.
- **Switching from Pre-Launch to Live Mode Later:** Only switch `SITE_MODE` and `NEXT_PUBLIC_SITE_MODE` to `live` once confirmed business address, official rates in MAD, legal privacy/terms review (CNDP Law 09-08), Supabase inventory, and approved payment credentials are finalized.
