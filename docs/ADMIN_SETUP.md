# TITRIT SURF CLUB — Secure Administrator Provisioning Guide

TITRIT SURF CLUB **never** includes hardcoded administrator accounts, default passwords, or client-side bypass routes. Follow this procedure to provision the first `owner` account securely using Supabase Authentication and PostgreSQL Row Level Security.

## 1. Apply Database Migrations
Run the migrations in order against your Supabase PostgreSQL instance:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_and_functions.sql`

> Do **not** run `supabase/seed.sql` in production unless you explicitly want concept placeholder rows populated.

## 2. Create the Initial Owner User in Supabase Auth
1. Open your Supabase Dashboard → **Authentication** → **Users** → **Add User**.
2. Enter the business owner's verified email address and generate a strong unique password (or send a secure invite link).
3. Copy the newly created user's UUID (`auth.users.id`).

## 3. Bind the `owner` Role in `public.profiles`
Execute the following SQL inside the Supabase SQL Editor (replacing placeholders with real values):

```sql
INSERT INTO public.profiles (id, role_id, full_name, email, preferred_locale, is_active)
VALUES (
  '<SUPABASE_AUTH_USER_UUID>',
  'owner',
  'TITRIT Owner',
  '<OWNER_VERIFIED_EMAIL>',
  'en',
  true
)
ON CONFLICT (id) DO UPDATE
SET role_id = 'owner', is_active = true;
```

## 4. Configure Application Environment Variables
Populate `.env.local` (development) or your Ubuntu systemd/PM2 environment file (production):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never expose to the client)

## 5. Role-Based Permission Matrix

| Role | Permitted Scope |
| :--- | :--- |
| `owner` | Full access including `SITE_MODE` switch (`prelaunch` ↔ `live`), payments, staff profiles, audit logs |
| `manager` | Bookings, availability, accommodations, pricing, surf services, packages, gallery, journal, messages, subscribers, audit logs |
| `receptionist` | Bookings, availability, opening interest leads, contact messages, equipment rentals |
| `surf_instructor` | Surf services, scheduled surf sessions, equipment inventory, rentals |
| `content_editor` | Gallery media, journal articles, translations |
