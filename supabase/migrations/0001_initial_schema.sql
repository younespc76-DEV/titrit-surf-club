-- =============================================================================
-- OUAZZI SURF CLUB — Initial Relational PostgreSQL Schema (Supabase)
-- Migration: 0001_initial_schema.sql
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Generic updated_at trigger helper
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

-- ---------------------------------------------------------------------------
-- 1. Roles & User Profiles
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.roles (
  id TEXT PRIMARY KEY CHECK (id IN ('owner', 'manager', 'receptionist', 'surf_instructor', 'content_editor', 'guest')),
  label TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

INSERT INTO public.roles (id, label, description) VALUES
  ('owner', 'Owner', 'Full platform ownership, live mode transition, financial & security settings.'),
  ('manager', 'Manager', 'Operational oversight across bookings, pricing, staff, and site content.'),
  ('receptionist', 'Receptionist', 'Guest check-in, reservation inquiries, availability, and messages.'),
  ('surf_instructor', 'Surf Instructor', 'Surf lessons, coaching schedules, guiding rosters, and equipment rentals.'),
  ('content_editor', 'Content Editor', 'Journal articles, gallery items, translations, and editorial pages.'),
  ('guest', 'Guest', 'Registered guest profile with read access to personal bookings.')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role_id TEXT NOT NULL DEFAULT 'guest' REFERENCES public.roles(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  preferred_locale TEXT NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en', 'fr', 'ar')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_profiles_role_id ON public.profiles(role_id);

-- ---------------------------------------------------------------------------
-- 2. Site Configuration (Pre-launch vs. Live Operational Mode)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_mode TEXT NOT NULL DEFAULT 'prelaunch' CHECK (site_mode IN ('prelaunch', 'live')),
  default_currency TEXT NOT NULL DEFAULT 'MAD' CHECK (default_currency IN ('MAD', 'EUR', 'USD')),
  enable_multi_currency BOOLEAN NOT NULL DEFAULT false,
  mad_to_eur_rate NUMERIC(10, 6),
  mad_to_usd_rate NUMERIC(10, 6),
  confirmed_address TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  whatsapp_number TEXT,
  instagram_url TEXT,
  tiktok_url TEXT,
  youtube_url TEXT,
  opening_announcement TEXT,
  live_payments_enabled BOOLEAN NOT NULL DEFAULT false,
  show_public_reviews BOOLEAN NOT NULL DEFAULT false,
  updated_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

INSERT INTO public.site_settings (id, site_mode, default_currency, live_payments_enabled, show_public_reviews)
VALUES (1, 'prelaunch', 'MAD', false, false)
ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------------------
-- 3. Accommodations, Units, Images, Amenities, Availability & Seasonal Rates
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.accommodations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN (
    'shared-dormitory', 'private-double', 'twin-room', 'premium-private', 'communal-space', 'rooftop-terrace'
  )),
  name_en TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  max_guests INTEGER NOT NULL CHECK (max_guests >= 0),
  bed_configuration TEXT NOT NULL,
  base_nightly_rate_mad NUMERIC(10, 2) CHECK (base_nightly_rate_mad IS NULL OR base_nightly_rate_mad >= 0),
  is_bookable BOOLEAN NOT NULL DEFAULT true,
  is_concept BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.accommodation_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  accommodation_id UUID NOT NULL REFERENCES public.accommodations(id) ON DELETE CASCADE,
  unit_code TEXT NOT NULL UNIQUE,
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  status TEXT NOT NULL DEFAULT 'inactive' CHECK (status IN ('available', 'maintenance', 'inactive')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_units_accommodation ON public.accommodation_units(accommodation_id);

CREATE TABLE IF NOT EXISTS public.accommodation_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  accommodation_id UUID NOT NULL REFERENCES public.accommodations(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  alt_en TEXT NOT NULL,
  alt_fr TEXT,
  alt_ar TEXT,
  is_concept BOOLEAN NOT NULL DEFAULT true,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  label_en TEXT NOT NULL,
  label_fr TEXT NOT NULL,
  label_ar TEXT NOT NULL,
  icon_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.accommodation_amenities (
  accommodation_id UUID NOT NULL REFERENCES public.accommodations(id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES public.amenities(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (accommodation_id, amenity_id)
);

CREATE TABLE IF NOT EXISTS public.seasonal_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  accommodation_id UUID NOT NULL REFERENCES public.accommodations(id) ON DELETE CASCADE,
  season_name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  nightly_rate_mad NUMERIC(10, 2) NOT NULL CHECK (nightly_rate_mad >= 0),
  min_nights INTEGER NOT NULL DEFAULT 1 CHECK (min_nights >= 1),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT seasonal_rates_valid_range CHECK (end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_seasonal_rates_dates ON public.seasonal_rates(accommodation_id, start_date, end_date);

CREATE TABLE IF NOT EXISTS public.availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID NOT NULL REFERENCES public.accommodation_units(id) ON DELETE CASCADE,
  stay_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'blocked')),
  booking_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT availability_unit_date_unique UNIQUE (unit_id, stay_date)
);

CREATE INDEX IF NOT EXISTS idx_availability_lookup ON public.availability(stay_date, status);

-- ---------------------------------------------------------------------------
-- 4. Surf Services, Sessions, Equipment & Rentals
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.surf_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN ('lessons', 'coaching', 'guiding', 'rentals')),
  skill_level TEXT NOT NULL CHECK (skill_level IN ('beginner', 'intermediate', 'advanced', 'all-levels')),
  name_en TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  duration_minutes INTEGER CHECK (duration_minutes IS NULL OR duration_minutes > 0),
  price_mad NUMERIC(10, 2) CHECK (price_mad IS NULL OR price_mad >= 0),
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.surf_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  surf_service_id UUID NOT NULL REFERENCES public.surf_services(id) ON DELETE RESTRICT,
  instructor_profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  session_date DATE NOT NULL,
  start_time TIME NOT NULL,
  spot_name TEXT,
  max_participants INTEGER NOT NULL DEFAULT 6 CHECK (max_participants > 0),
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.surf_equipment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku TEXT NOT NULL UNIQUE,
  equipment_type TEXT NOT NULL CHECK (equipment_type IN ('soft-top', 'longboard', 'mid-length', 'shortboard', 'wetsuit', 'accessory')),
  brand_model TEXT NOT NULL,
  size_spec TEXT NOT NULL,
  condition TEXT NOT NULL DEFAULT 'good' CHECK (condition IN ('new', 'good', 'fair', 'maintenance')),
  daily_rate_mad NUMERIC(10, 2) CHECK (daily_rate_mad IS NULL OR daily_rate_mad >= 0),
  quantity_total INTEGER NOT NULL DEFAULT 1 CHECK (quantity_total >= 0),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.equipment_rentals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id UUID NOT NULL REFERENCES public.surf_equipment(id) ON DELETE RESTRICT,
  booking_id UUID,
  guest_name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  total_mad NUMERIC(10, 2) CHECK (total_mad IS NULL OR total_mad >= 0),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'checked_out', 'returned', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT rental_valid_dates CHECK (end_date >= start_date)
);

-- ---------------------------------------------------------------------------
-- 5. Packages & Lifestyle Experiences
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  duration_nights INTEGER NOT NULL CHECK (duration_nights > 0),
  default_accommodation_id UUID REFERENCES public.accommodations(id) ON DELETE SET NULL,
  base_price_mad NUMERIC(10, 2) CHECK (base_price_mad IS NULL OR base_price_mad >= 0),
  is_concept BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.package_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES public.packages(id) ON DELETE CASCADE,
  item_kind TEXT NOT NULL CHECK (item_kind IN ('included', 'excluded', 'optional')),
  label_en TEXT NOT NULL,
  label_fr TEXT NOT NULL,
  label_ar TEXT NOT NULL,
  extra_price_mad NUMERIC(10, 2) CHECK (extra_price_mad IS NULL OR extra_price_mad >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_en TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  optional_price_mad NUMERIC(10, 2) CHECK (optional_price_mad IS NULL OR optional_price_mad >= 0),
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- ---------------------------------------------------------------------------
-- 6. Guests, Bookings, Booking Items, Payments & Refunds
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  surf_experience TEXT CHECK (surf_experience IN ('first-time', 'beginner', 'intermediate', 'advanced')),
  preferred_locale TEXT NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en', 'fr', 'ar')),
  marketing_consent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_guests_email ON public.guests(lower(email));

CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT NOT NULL UNIQUE,
  guest_id UUID NOT NULL REFERENCES public.guests(id) ON DELETE RESTRICT,
  accommodation_id UUID REFERENCES public.accommodations(id) ON DELETE SET NULL,
  unit_id UUID REFERENCES public.accommodation_units(id) ON DELETE SET NULL,
  package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count > 0 AND guest_count <= 20),
  surf_experience TEXT CHECK (surf_experience IN ('first-time', 'beginner', 'intermediate', 'advanced')),
  special_requests TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN (
    'interest', 'pending', 'confirmed', 'checked_in', 'checked_out', 'cancellation_requested', 'cancelled'
  )),
  currency TEXT NOT NULL DEFAULT 'MAD' CHECK (currency IN ('MAD', 'EUR', 'USD')),
  subtotal_mad NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (subtotal_mad >= 0),
  total_mad NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (total_mad >= 0),
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT bookings_valid_dates CHECK (check_out > check_in)
);

CREATE INDEX IF NOT EXISTS idx_bookings_dates ON public.bookings(check_in, check_out);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);

-- Wire FK from availability and equipment_rentals to bookings
ALTER TABLE public.availability
  DROP CONSTRAINT IF EXISTS fk_availability_booking;
ALTER TABLE public.availability
  ADD CONSTRAINT fk_availability_booking FOREIGN KEY (booking_id) REFERENCES public.bookings(id) ON DELETE SET NULL;

ALTER TABLE public.equipment_rentals
  DROP CONSTRAINT IF EXISTS fk_rentals_booking;
ALTER TABLE public.equipment_rentals
  ADD CONSTRAINT fk_rentals_booking FOREIGN KEY (booking_id) REFERENCES public.bookings(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS public.booking_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('accommodation', 'package', 'surf_service', 'experience', 'rental')),
  item_ref_id UUID,
  label TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_price_mad NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (unit_price_mad >= 0),
  line_total_mad NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (line_total_mad >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_booking_items_booking ON public.booking_items(booking_id);

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
  provider TEXT NOT NULL CHECK (provider IN ('none', 'cmi_morocco', 'international_psp', 'pay_on_arrival', 'bank_transfer')),
  provider_payment_id TEXT,
  idempotency_key TEXT NOT NULL UNIQUE,
  amount_mad NUMERIC(10, 2) NOT NULL CHECK (amount_mad >= 0),
  currency TEXT NOT NULL DEFAULT 'MAD',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'authorized', 'paid', 'failed', 'cancelled', 'refunded')),
  webhook_verified BOOLEAN NOT NULL DEFAULT false,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_payments_booking ON public.payments(booking_id);

CREATE TABLE IF NOT EXISTS public.refunds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE RESTRICT,
  amount_mad NUMERIC(10, 2) NOT NULL CHECK (amount_mad > 0),
  reason TEXT NOT NULL,
  provider_refund_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processed', 'failed')),
  processed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- ---------------------------------------------------------------------------
-- 7. Pre-launch Interest, Contact, Newsletter, Gallery, Journal, Translations, Reviews & Audit
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opening_interest (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  preferred_check_in DATE,
  preferred_check_out DATE,
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count > 0 AND guest_count <= 20),
  accommodation_slug TEXT,
  package_slug TEXT,
  optional_activities TEXT[] NOT NULL DEFAULT '{}',
  surf_experience TEXT CHECK (surf_experience IN ('first-time', 'beginner', 'intermediate', 'advanced')),
  special_requests TEXT,
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'fr', 'ar')),
  marketing_consent BOOLEAN NOT NULL DEFAULT false,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_opening_interest_email ON public.opening_interest(lower(email));

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'fr', 'ar')),
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'fr', 'ar')),
  source TEXT NOT NULL DEFAULT 'website',
  consent_granted BOOLEAN NOT NULL DEFAULT true CHECK (consent_granted = true),
  consent_timestamp TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  unsubscribed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL CHECK (category IN ('surf', 'taghazout', 'lifestyle', 'accommodation', 'culture')),
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  storage_path TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_fr TEXT,
  title_ar TEXT,
  caption_en TEXT,
  caption_fr TEXT,
  caption_ar TEXT,
  is_concept BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.journal_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  category TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  excerpt_fr TEXT NOT NULL,
  excerpt_ar TEXT NOT NULL,
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  cover_image_path TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  namespace TEXT NOT NULL,
  key TEXT NOT NULL,
  value_en TEXT NOT NULL,
  value_fr TEXT,
  value_ar TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT translations_ns_key_unique UNIQUE (namespace, key)
);

CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  country TEXT,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  quote TEXT NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_role TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- Attach updated_at triggers across mutable tables
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'roles','profiles','site_settings','accommodations','accommodation_units',
    'accommodation_images','amenities','seasonal_rates','availability',
    'surf_services','surf_sessions','surf_equipment','equipment_rentals',
    'packages','package_items','experiences','guests','bookings','booking_items',
    'payments','refunds','opening_interest','contact_messages',
    'newsletter_subscribers','gallery_items','journal_posts','translations','reviews'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at ON public.%I;', t);
    EXECUTE format(
      'CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();',
      t
    );
  END LOOP;
END;
$$;
