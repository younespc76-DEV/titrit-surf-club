# OUAZZI SURF CLUB — Brand Identity Guidelines

> **Status Notice:** This brand identity system — including all logo lockups, geometric emblems, and visual tokens — is a **proposed brand identity** prepared for **OUAZZI SURF CLUB (ⵡⴰⵣⵣⵉ)** pending final owner approval and formal trademark clearance in Morocco (OMPIC) and target international markets.

---

## 1. Brand Essence

- **Brand Name:** OUAZZI SURF CLUB
- **Amazigh Script:** ⵡⴰⵣⵣⵉ (*Ouazzi*)
- **Location:** Taghazout, Morocco (Future Project)
- **Primary Slogan:** *"Follow your star. Ride your wave."*
- **Secondary Slogans:**
  - *"Come for the waves. Stay for the people."*
  - *"An Atlantic escape with an Amazigh soul."*
  - *"More than a surf camp."*
  - *"Find your rhythm."*
  - *"Your next adventure starts here."*

### Brand Personality
Authentic · Adventurous · Friendly · Premium · Relaxed · International · Community-driven · Connected to nature · Proud of Moroccan and Amazigh heritage.

---

## 2. Logo System (`public/branding/`)

The OUAZZI emblem weaves three symbolic anchors into one timeless mark:

1. **The Four-Point Coastal Star** — Sculpted with sharp concave arcs, symbolizing orientation, ambition, and the guiding Atlantic horizon of **OUAZZI SURF CLUB (ⵡⴰⵣⵣⵉ)**.
2. **Atlantic Ocean Swell Waves** — Two rhythmic curves beneath the star echoing the long right-hand point breaks of Taghazout.
3. **Minimal Amazigh Geometry** — Open chevron facets and flanking diamond points honoring Amazigh weaving, architecture, and Atlas-to-Atlantic equilibrium.

### Logo Asset Inventory

| Variant | SVG File | Transparent PNG File | Recommended Use |
| :--- | :--- | :--- | :--- |
| **Primary Lockup** | `ouazzi-logo-primary.svg` | `ouazzi-logo-primary.png` | Editorial covers, booking PDFs, website light headers |
| **Horizontal Lockup** | `ouazzi-logo-horizontal.svg` | `ouazzi-logo-horizontal.png` | Website navigation bars, surfboard stringers, email footers |
| **Vertical Lockup** | `ouazzi-logo-vertical.svg` | `ouazzi-logo-vertical.png` | T-shirt backs, tote bags, hostel entrance signage |
| **Icon Mark (Color)** | `ouazzi-icon.svg` | `ouazzi-icon.png` | Surfboard nose badges, mobile marks, stamps, embroidery |
| **Icon Mark (Light)** | `ouazzi-icon-light.svg` | `ouazzi-icon-light.png` | Dark photography overlays, midnight footer |
| **Light Full Lockup** | `ouazzi-logo-light.svg` | `ouazzi-logo-light.png` | Hero video overlay, Midnight Blue & Atlantic Blue surfaces |
| **Dark Full Lockup** | `ouazzi-logo-dark.svg` | `ouazzi-logo-dark.png` | Warm Sand & Off White print and digital collateral |
| **Monochrome Dark** | `ouazzi-logo-monochrome-dark.svg` | `ouazzi-logo-monochrome-dark.png` | Single-ink print, laser-engraved cedar signage, receipts |
| **Monochrome Light** | `ouazzi-logo-monochrome-light.svg` | `ouazzi-logo-monochrome-light.png` | Dark apparel screen-printing, etched glass |
| **Favicon & Touch** | `favicon.svg` | `favicon.ico`, `apple-touch-icon.png` | Browser tabs, iOS/Android home screens |
| **Social Avatar** | — | `social-avatar.png` (1080×1080) | Instagram, WhatsApp Business, YouTube profiles |
| **Open Graph Card** | — | `og-image.png` (1200×630) | Link previews across WhatsApp, X, LinkedIn, Facebook |

### Clear Space & Minimum Size Rules
- **Clear space:** Maintain a minimum exclusion zone equal to **50% of the Ouazzi Star height (`0.5×`)** on all four sides of any logo lockup.
- **Minimum digital width:** Primary/Horizontal lockup ≥ `128px`; Icon-only mark ≥ `24px`.
- **Minimum print width:** Primary/Horizontal lockup ≥ `35mm`; Icon-only mark ≥ `10mm`.
- **Do not:** Stretch or distort aspect ratios, apply drop shadows/neon glows, recolor outside the official palette, place low-contrast variants over busy photography without a dark scrim, or remove the star/wave proportion balance.

---

## 3. Color Palette

| Token | Name | Hex | RGB | Primary Role |
| :--- | :--- | :--- | :--- | :--- |
| `--color-atlantic` | **Atlantic Blue** | `#123F49` | `18, 63, 73` | Primary brand color, deep ocean bands, primary buttons |
| `--color-sand` | **Warm Sand** | `#F5EFE4` | `245, 239, 228` | Primary editorial page canvas, sunlit architectural warmth |
| `--color-terracotta` | **Terracotta** | `#C66B43` | `198, 107, 67` | Moroccan clay accents, eyebrows, interactive highlights |
| `--color-starlight` | **Starlight Gold** | `#E9B65C` | `233, 182, 92` | Ouazzi star emblem, night transitions, prestige cues |
| `--color-midnight` | **Midnight Blue** | `#17252B` | `23, 37, 43` | Cinematic intro, night CTA, primary body & heading ink |
| `--color-offwhite` | **Off White** | `#FAF8F3` | `250, 248, 243` | High-contrast cards, form surfaces, clean breathing space |

### Accessibility Contrast Standards (WCAG 2.2 AA)
- **Midnight Blue (`#17252B`) on Warm Sand (`#F5EFE4`):** `13.4:1` (AAA)
- **Atlantic Blue (`#123F49`) on Off White (`#FAF8F3`):** `11.1:1` (AAA)
- **Off White (`#FAF8F3`) on Atlantic Blue (`#123F49`):** `11.1:1` (AAA)
- **Starlight Gold (`#E9B65C`) on Midnight Blue (`#17252B`):** `8.6:1` (AAA — safe for text & icons on dark surfaces; never use Starlight Gold for body text on light Warm Sand/Off White)
- **Terracotta (`#C66B43`)**: Use darkened Terracotta (`#A8522E`) for small body links on light backgrounds to exceed `4.5:1`; use pure `#C66B43` for large display accents, borders, and icons.

---

## 4. Typography System (Concept A: Atlantic Editorial)

| Role | Font Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| **Architectural Display** | `Space Grotesk` | 500, 600, 700 | Bold uppercase hero headlines, section titles, monumental footer wordmark, pill CTAs |
| **Poetic Editorial Accent** | `Cormorant Garamond` | 400, 500, 600, Italic | Lowercase italic inline highlights (`star.`, `wave.`, `atlantic`, `escape.`), taglines, editorial numerals |
| **UI & Body** | `Manrope` | 400, 500, 600, 700 | Body copy, tracked uppercase eyebrows (`01 / THE OUAZZI SPIRIT`), navigation & forms |
| **Arabic Script (RTL)** | `Noto Sans Arabic` | 400, 500, 600, 700 | Clean upright Arabic localization with full RTL mirroring |
| **Amazigh Script** | `Noto Sans Tifinagh` | 400 | Authentic rendering of `ⵡⴰⵣⵣⵉ` across all operating systems |

### Type Scale & Rhythm
- **Hero Display:** `clamp(3rem, 7vw, 6.25rem)` · Line-height `1.02` · Tracking `-0.025em`
- **Section Heading (H2):** `clamp(2.25rem, 4.5vw, 4rem)` · Line-height `1.08` · Tracking `-0.02em`
- **Subheading (H3):** `clamp(1.5rem, 2.5vw, 2.25rem)` · Line-height `1.2`
- **Eyebrow Label:** `0.75rem` uppercase · Tracking `0.22em` · `Manrope` Semibold
- **Body Editorial:** `1.0625rem` (`17px`) · Line-height `1.7` · Max measure `65ch`

---

## 5. Physical & Digital Applications

- **Website Navigation:** Use `ouazzi-logo-light.svg` over transparent dark hero imagery; cross-fade smoothly to `ouazzi-logo-horizontal.svg` when the header locks onto its Warm Sand/Off White scrolled surface.
- **Custom Surfboards:** Place the Ouazzi Star & Wave crest centered along the upper third of the cream resin deck framed by Atlantic Blue pinlines and Terracotta tail accents, with `OUAZZI` vertical serif typography along the stringer.
- **Apparel & Signage:** Use `ouazzi-logo-vertical.svg` on natural cotton sand T-shirts (`#17252B` ink) and cedar entrance plaques (engraved monochrome or brushed brass star inlay).
- **Booking & Pre-Launch Documents:** Use `ouazzi-logo-primary.png` top-left with `0.5×` clear space on Off White headers.
