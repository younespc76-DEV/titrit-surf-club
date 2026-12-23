import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validation/schemas";
import { checkRateLimit, extractClientIp } from "@/lib/security/rate-limit";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: "Too many messages sent. Please wait before trying again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = contactMessageSchema.safeParse(body);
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
      message:
        "Message validated. Live database storage is pending Supabase configuration in this environment.",
    });
  }

  const { error } = await supabase.from("contact_messages").insert({
    full_name: data.fullName,
    email: data.email.toLowerCase(),
    phone: data.phone || null,
    subject: data.subject,
    message: data.message,
    locale: data.locale,
  });

  if (error) {
    return NextResponse.json(
      { error: "PERSISTENCE_ERROR", message: "Failed to store contact message." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { ok: true, persisted: true, backendConfigured: true },
    { status: 201 }
  );
}
