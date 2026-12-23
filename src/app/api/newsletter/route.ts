import { NextResponse } from "next/server";
import { newsletterSubscribeSchema } from "@/lib/validation/schemas";
import { checkRateLimit, extractClientIp } from "@/lib/security/rate-limit";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const limit = checkRateLimit(`newsletter:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = newsletterSubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "VALIDATION_FAILED", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const supabase = createServiceRoleSupabaseClient();

  if (!supabase) {
    return NextResponse.json({
      ok: true,
      persisted: false,
      backendConfigured: false,
      message: "Subscription validated locally (Supabase not configured in preview).",
    });
  }

  const { error } = await supabase.from("newsletter_subscribers").upsert(
    {
      email: data.email.toLowerCase(),
      full_name: data.fullName || null,
      locale: data.locale,
      source: data.source,
      consent_granted: true,
      consent_timestamp: new Date().toISOString(),
      unsubscribed_at: null,
    },
    { onConflict: "email" }
  );

  if (error) {
    return NextResponse.json({ error: "PERSISTENCE_ERROR" }, { status: 500 });
  }

  return NextResponse.json(
    { ok: true, persisted: true, backendConfigured: true },
    { status: 201 }
  );
}
