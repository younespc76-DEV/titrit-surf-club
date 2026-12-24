-- =============================================================================
-- TITRIT SURF CLUB — Row Level Security Policies & Transactional Functions
-- Migration: 0002_rls_and_functions.sql
-- =============================================================================

-- Role check helpers (SECURITY DEFINER to safely inspect profiles without recursive RLS)
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role_id FROM public.profiles WHERE id = auth.uid() AND is_active = true LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.has_any_role(allowed_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(public.current_user_role() = ANY(allowed_roles), false);
$$;

-- Enable RLS across every table
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'roles','profiles','site_settings','accommodations','accommodation_units',
    'accommodation_images','amenities','accommodation_amenities','seasonal_rates',
    'availability','surf_services','surf_sessions','surf_equipment','equipment_rentals',
    'packages','package_items','experiences','guests','bookings','booking_items',
    'payments','refunds','opening_interest','contact_messages',
    'newsletter_subscribers','gallery_items','journal_posts','translations',
    'reviews','audit_logs'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
  END LOOP;
END;
$$;

-- Public read-only policies for published catalog & public site settings
CREATE POLICY "Public read published accommodations"
  ON public.accommodations FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['owner','manager','receptionist','content_editor']));

CREATE POLICY "Public read accommodation images"
  ON public.accommodation_images FOR SELECT USING (true);

CREATE POLICY "Public read amenities"
  ON public.amenities FOR SELECT USING (true);

CREATE POLICY "Public read accommodation amenities"
  ON public.accommodation_amenities FOR SELECT USING (true);

CREATE POLICY "Public read published surf services"
  ON public.surf_services FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['owner','manager','surf_instructor','content_editor']));

CREATE POLICY "Public read published packages"
  ON public.packages FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['owner','manager','receptionist','content_editor']));

CREATE POLICY "Public read package items"
  ON public.package_items FOR SELECT USING (true);

CREATE POLICY "Public read published experiences"
  ON public.experiences FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['owner','manager','content_editor']));

CREATE POLICY "Public read published gallery"
  ON public.gallery_items FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['owner','manager','content_editor']));

CREATE POLICY "Public read published journal"
  ON public.journal_posts FOR SELECT USING (status = 'published' OR public.has_any_role(ARRAY['owner','manager','content_editor']));

CREATE POLICY "Public read translations"
  ON public.translations FOR SELECT USING (true);

CREATE POLICY "Public read verified published reviews"
  ON public.reviews FOR SELECT USING ((is_verified = true AND is_published = true) OR public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Public read site settings"
  ON public.site_settings FOR SELECT USING (true);

-- Owner-only site settings updates
CREATE POLICY "Owner update site settings"
  ON public.site_settings FOR UPDATE USING (public.has_any_role(ARRAY['owner'])) WITH CHECK (public.has_any_role(ARRAY['owner']));

-- Profiles: users read own profile; owners & managers manage staff profiles
CREATE POLICY "Users read own profile"
  ON public.profiles FOR SELECT USING (id = auth.uid() OR public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Owner manage profiles"
  ON public.profiles FOR ALL USING (public.has_any_role(ARRAY['owner'])) WITH CHECK (public.has_any_role(ARRAY['owner']));

-- Catalog write access by role
CREATE POLICY "Managers edit accommodations"
  ON public.accommodations FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Managers edit units"
  ON public.accommodation_units FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Managers edit availability"
  ON public.availability FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Managers edit seasonal rates"
  ON public.seasonal_rates FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Surf staff manage services and sessions"
  ON public.surf_services FOR ALL USING (public.has_any_role(ARRAY['owner','manager','surf_instructor'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','surf_instructor']));

CREATE POLICY "Surf staff manage sessions"
  ON public.surf_sessions FOR ALL USING (public.has_any_role(ARRAY['owner','manager','surf_instructor','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','surf_instructor']));

CREATE POLICY "Surf staff manage equipment"
  ON public.surf_equipment FOR ALL USING (public.has_any_role(ARRAY['owner','manager','surf_instructor'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','surf_instructor']));

CREATE POLICY "Surf staff manage rentals"
  ON public.equipment_rentals FOR ALL USING (public.has_any_role(ARRAY['owner','manager','surf_instructor','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','surf_instructor','receptionist']));

CREATE POLICY "Managers edit packages"
  ON public.packages FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Content editors manage gallery"
  ON public.gallery_items FOR ALL USING (public.has_any_role(ARRAY['owner','manager','content_editor'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','content_editor']));

CREATE POLICY "Content editors manage journal"
  ON public.journal_posts FOR ALL USING (public.has_any_role(ARRAY['owner','manager','content_editor'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','content_editor']));

-- Operational guest/booking/payment/lead tables (staff only for read/update; inserts validated via server Route Handlers / service role)
CREATE POLICY "Staff access guests"
  ON public.guests FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Staff access bookings"
  ON public.bookings FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Staff access booking items"
  ON public.booking_items FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Owners and managers access payments"
  ON public.payments FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Owners and managers access refunds"
  ON public.refunds FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Staff access opening interest"
  ON public.opening_interest FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Staff access contact messages"
  ON public.contact_messages FOR ALL USING (public.has_any_role(ARRAY['owner','manager','receptionist'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager','receptionist']));

CREATE POLICY "Staff access newsletter subscribers"
  ON public.newsletter_subscribers FOR ALL USING (public.has_any_role(ARRAY['owner','manager'])) WITH CHECK (public.has_any_role(ARRAY['owner','manager']));

CREATE POLICY "Owners and managers read audit logs"
  ON public.audit_logs FOR SELECT USING (public.has_any_role(ARRAY['owner','manager']));

-- ---------------------------------------------------------------------------
-- Transactional Booking Creation RPC (Prevents Double Booking & Client Price Tampering)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.create_booking_transactional(
  p_reference_code TEXT,
  p_full_name TEXT,
  p_email TEXT,
  p_phone TEXT,
  p_country TEXT,
  p_accommodation_slug TEXT,
  p_package_slug TEXT,
  p_check_in DATE,
  p_check_out DATE,
  p_guest_count INTEGER,
  p_surf_experience TEXT,
  p_special_requests TEXT,
  p_locale TEXT DEFAULT 'en'
)
RETURNS TABLE (
  booking_id UUID,
  reference_code TEXT,
  unit_code TEXT,
  total_mad NUMERIC,
  booking_status TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_mode TEXT;
  v_acc RECORD;
  v_pkg RECORD;
  v_unit RECORD;
  v_guest_id UUID;
  v_booking_id UUID;
  v_nights INTEGER;
  v_day DATE;
  v_day_rate NUMERIC(10, 2);
  v_subtotal NUMERIC(10, 2) := 0;
  v_conflict_count INTEGER;
BEGIN
  -- 1. Enforce operational site mode at the database layer
  SELECT site_mode INTO v_mode FROM public.site_settings WHERE id = 1;
  IF COALESCE(v_mode, 'prelaunch') <> 'live' THEN
    RAISE EXCEPTION 'PRELAUNCH_MODE_ACTIVE: Live bookings are disabled while SITE_MODE is prelaunch.';
  END IF;

  -- 2. Validate dates & guests
  v_nights := p_check_out - p_check_in;
  IF v_nights <= 0 THEN
    RAISE EXCEPTION 'INVALID_DATES: Check-out must be after check-in.';
  END IF;

  SELECT * INTO v_acc FROM public.accommodations
  WHERE slug = p_accommodation_slug AND is_published = true AND is_bookable = true
  LIMIT 1;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'ACCOMMODATION_NOT_FOUND';
  END IF;

  IF p_guest_count > v_acc.max_guests THEN
    RAISE EXCEPTION 'CAPACITY_EXCEEDED: Requested % guests exceeds capacity %.', p_guest_count, v_acc.max_guests;
  END IF;

  -- 3. Atomically lock an available accommodation unit with FOR UPDATE SKIP LOCKED
  SELECT u.* INTO v_unit
  FROM public.accommodation_units u
  WHERE u.accommodation_id = v_acc.id
    AND u.status = 'available'
    AND u.capacity >= p_guest_count
    AND NOT EXISTS (
      SELECT 1 FROM public.availability a
      WHERE a.unit_id = u.id
        AND a.stay_date >= p_check_in
        AND a.stay_date < p_check_out
        AND a.status IN ('reserved', 'blocked')
    )
  ORDER BY u.unit_code ASC
  LIMIT 1
  FOR UPDATE SKIP LOCKED;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'NO_AVAILABILITY: No units available for selected dates.';
  END IF;

  -- Double-check inside lock
  SELECT COUNT(*) INTO v_conflict_count
  FROM public.availability
  WHERE unit_id = v_unit.id
    AND stay_date >= p_check_in
    AND stay_date < p_check_out
    AND status IN ('reserved', 'blocked');

  IF v_conflict_count > 0 THEN
    RAISE EXCEPTION 'AVAILABILITY_CONFLICT';
  END IF;

  -- 4. Authoritative server-side price calculation (seasonal rate fallback to base rate)
  v_day := p_check_in;
  WHILE v_day < p_check_out LOOP
    SELECT sr.nightly_rate_mad INTO v_day_rate
    FROM public.seasonal_rates sr
    WHERE sr.accommodation_id = v_acc.id
      AND sr.is_active = true
      AND v_day BETWEEN sr.start_date AND sr.end_date
    ORDER BY sr.nightly_rate_mad DESC
    LIMIT 1;

    v_day_rate := COALESCE(v_day_rate, v_acc.base_nightly_rate_mad);
    IF v_day_rate IS NULL THEN
      RAISE EXCEPTION 'RATE_NOT_CONFIGURED: Nightly rate must be configured before live bookings.';
    END IF;
    v_subtotal := v_subtotal + v_day_rate;
    v_day := v_day + 1;
  END LOOP;

  -- Optional package surcharge if selected and priced
  IF p_package_slug IS NOT NULL AND length(trim(p_package_slug)) > 0 THEN
    SELECT * INTO v_pkg FROM public.packages WHERE slug = p_package_slug AND is_published = true LIMIT 1;
    IF FOUND AND v_pkg.base_price_mad IS NOT NULL THEN
      v_subtotal := v_pkg.base_price_mad * p_guest_count;
    END IF;
  END IF;

  -- 5. Upsert guest & create booking
  INSERT INTO public.guests (full_name, email, phone, country, surf_experience, preferred_locale)
  VALUES (p_full_name, lower(trim(p_email)), p_phone, p_country, p_surf_experience, p_locale)
  RETURNING id INTO v_guest_id;

  INSERT INTO public.bookings (
    reference_code, guest_id, accommodation_id, unit_id, package_id,
    check_in, check_out, guest_count, surf_experience, special_requests,
    status, currency, subtotal_mad, total_mad
  ) VALUES (
    p_reference_code, v_guest_id, v_acc.id, v_unit.id, v_pkg.id,
    p_check_in, p_check_out, p_guest_count, p_surf_experience, p_special_requests,
    'pending', 'MAD', v_subtotal, v_subtotal
  )
  RETURNING id INTO v_booking_id;

  -- 6. Reserve every night atomically
  v_day := p_check_in;
  WHILE v_day < p_check_out LOOP
    INSERT INTO public.availability (unit_id, stay_date, status, booking_id)
    VALUES (v_unit.id, v_day, 'reserved', v_booking_id)
    ON CONFLICT (unit_id, stay_date)
    DO UPDATE SET status = 'reserved', booking_id = EXCLUDED.booking_id;
    v_day := v_day + 1;
  END LOOP;

  INSERT INTO public.booking_items (booking_id, item_type, item_ref_id, label, quantity, unit_price_mad, line_total_mad)
  VALUES (v_booking_id, 'accommodation', v_acc.id, v_acc.name_en, v_nights, v_subtotal / v_nights, v_subtotal);

  INSERT INTO public.audit_logs (action, entity_type, entity_id, payload)
  VALUES ('booking.created', 'booking', v_booking_id::text, jsonb_build_object(
    'reference_code', p_reference_code,
    'unit_code', v_unit.unit_code,
    'total_mad', v_subtotal
  ));

  RETURN QUERY SELECT v_booking_id, p_reference_code, v_unit.unit_code, v_subtotal, 'pending'::text;
END;
$$;
