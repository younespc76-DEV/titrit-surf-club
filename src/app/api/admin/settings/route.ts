import { NextResponse } from "next/server";
import { requireAdminRole } from "@/lib/auth/admin";
import { siteSettingsUpdateSchema } from "@/lib/validation/schemas";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function PATCH(request: Request) {
  const auth = await requireAdminRole(["owner"]);
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = siteSettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_FAILED",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "BACKEND_UNAVAILABLE" }, { status: 503 });
  }

  const data = parsed.data;
  const { error } = await supabase
    .from("site_settings")
    .update({
      site_mode: data.siteMode,
      confirmed_address: data.confirmedAddress || null,
      contact_email: data.contactEmail || null,
      contact_phone: data.contactPhone || null,
      whatsapp_number: data.whatsappNumber || null,
      instagram_url: data.instagramUrl || null,
      live_payments_enabled: data.siteMode === "live" ? data.livePaymentsEnabled : false,
      show_public_reviews: data.showPublicReviews,
      updated_by: auth.session.userId,
    })
    .eq("id", 1);

  if (error) {
    return NextResponse.json({ error: "UPDATE_FAILED", message: error.message }, { status: 500 });
  }

  await supabase.from("audit_logs").insert({
    actor_id: auth.session.userId,
    actor_role: auth.session.role,
    action: "site_settings.updated",
    entity_type: "site_settings",
    entity_id: "1",
    payload: {
      siteMode: data.siteMode,
      livePaymentsEnabled: data.siteMode === "live" ? data.livePaymentsEnabled : false,
    },
  });

  return NextResponse.json({ ok: true, siteMode: data.siteMode });
}
