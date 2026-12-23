import { NextResponse } from "next/server";
import { requireAdminRole } from "@/lib/auth/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireAdminRole();
  if (!auth.ok) return auth.response;

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "BACKEND_UNAVAILABLE" }, { status: 503 });
  }

  const [
    settingsRes,
    bookingsRes,
    interestRes,
    messagesRes,
    subscribersRes,
    accommodationsRes,
    packagesRes,
    auditRes,
  ] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).single(),
    supabase.from("bookings").select("id, reference_code, check_in, check_out, guest_count, status, total_mad, created_at").order("created_at", { ascending: false }).limit(25),
    supabase.from("opening_interest").select("id, reference_code, full_name, email, country, preferred_check_in, preferred_check_out, guest_count, accommodation_slug, package_slug, status, created_at").order("created_at", { ascending: false }).limit(25),
    supabase.from("contact_messages").select("id, full_name, email, subject, status, created_at").order("created_at", { ascending: false }).limit(25),
    supabase.from("newsletter_subscribers").select("id, email, locale, consent_timestamp").order("created_at", { ascending: false }).limit(50),
    supabase.from("accommodations").select("id, slug, category, name_en, max_guests, base_nightly_rate_mad, is_concept, is_published").order("sort_order"),
    supabase.from("packages").select("id, slug, name_en, duration_nights, base_price_mad, is_concept, is_published").order("sort_order"),
    supabase.from("audit_logs").select("id, actor_role, action, entity_type, entity_id, created_at").order("created_at", { ascending: false }).limit(20),
  ]);

  return NextResponse.json({
    session: auth.session,
    siteSettings: settingsRes.data || null,
    bookings: bookingsRes.data || [],
    openingInterest: interestRes.data || [],
    contactMessages: messagesRes.data || [],
    newsletterSubscribers: subscribersRes.data || [],
    accommodations: accommodationsRes.data || [],
    packages: packagesRes.data || [],
    auditLogs: auditRes.data || [],
  });
}
