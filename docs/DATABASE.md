# TITRIT SURF CLUB — PostgreSQL Database Architecture

The relational schema lives in:
- `supabase/migrations/0001_initial_schema.sql` — 30 tables, primary/foreign keys, `CHECK` constraints, indexes, and automatic `updated_at` triggers.
- `supabase/migrations/0002_rls_and_functions.sql` — Row Level Security (`ENABLE ROW LEVEL SECURITY` on every table), role-check helpers (`current_user_role`, `has_any_role`), and the atomic `create_booking_transactional` PostgreSQL function.
- `supabase/seed.sql` — Strictly development-only concept placeholders (NULL pricing, zero fake reviews or credentials).

## Core Entity Groups

1. **Identity & Security:** `roles`, `profiles`, `site_settings`, `audit_logs`
2. **Hospitality Inventory:** `accommodations`, `accommodation_units`, `accommodation_images`, `amenities`, `accommodation_amenities`, `seasonal_rates`, `availability`
3. **Surf Club Operations:** `surf_services`, `surf_sessions`, `surf_equipment`, `equipment_rentals`
4. **Packages & Experiences:** `packages`, `package_items`, `experiences`
5. **Reservations & Payments:** `guests`, `bookings`, `booking_items`, `payments`, `refunds`
6. **Pre-Launch & Editorial:** `opening_interest`, `contact_messages`, `newsletter_subscribers`, `gallery_items`, `journal_posts`, `translations`, `reviews`

## Double-Booking & Price-Tampering Prevention
Live reservations execute exclusively via `public.create_booking_transactional(...)`:
- Verifies `site_settings.site_mode = 'live'` inside PostgreSQL (rejects live bookings if `prelaunch`).
- Selects a free unit with `FOR UPDATE SKIP LOCKED` to eliminate race conditions across concurrent checkouts.
- Calculates total stay amounts purely server-side from `seasonal_rates` and `accommodations.base_nightly_rate_mad` in **MAD**, ignoring any client-supplied price totals.
- Reserves every night inside `availability` within the same ACID transaction and writes an entry to `audit_logs`.
