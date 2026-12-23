import { NextResponse } from "next/server";
import { bookingRequestSchema } from "@/lib/validation/schemas";
import { checkRateLimit, extractClientIp } from "@/lib/security/rate-limit";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { generateReferenceCode } from "@/lib/utils";
import { buildInterestConfirmationEmail } from "@/lib/email/templates";
import { getAccommodationBySlug } from "@/content/accommodations";

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const limit = checkRateLimit(`interest:${ip}`, 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: "Too many submissions. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "INVALID_JSON", message: "Malformed JSON request payload." },
      { status: 400 }
    );
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_FAILED",
        message: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceCode = generateReferenceCode("INT");
  const acc = getAccommodationBySlug(data.accommodationSlug);
  const emailPreview = buildInterestConfirmationEmail({
    fullName: data.fullName,
    email: data.email,
    referenceCode,
    checkIn: data.checkIn,
    checkOut: data.checkOut,
    accommodationName: acc?.name[data.locale] || data.accommodationSlug,
    locale: data.locale,
  });

  const supabase = createServiceRoleSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: true,
        mode: "prelaunch",
        persisted: false,
        backendConfigured: false,
        referenceCode,
        status: "validated_preview_only",
        message:
          "Reservation interest validated. Supabase credentials are not configured in this environment, so no database record or live booking was created.",
        emailSubjectPrepared: emailPreview.subject,
      },
      { status: 200 }
    );
  }

  const { error: dbError } = await supabase.from("opening_interest").insert({
    reference_code: referenceCode,
    full_name: data.fullName,
    email: data.email.toLowerCase(),
    phone: data.phone,
    country: data.country,
    preferred_check_in: data.checkIn,
    preferred_check_out: data.checkOut,
    guest_count: data.guestCount,
    accommodation_slug: data.accommodationSlug,
    package_slug: data.packageSlug || null,
    optional_activities: data.optionalActivities,
    surf_experience: data.surfExperience,
    special_requests: data.specialRequests || null,
    locale: data.locale,
    marketing_consent: data.marketingConsent,
    utm_source: data.utmSource || null,
    utm_medium: data.utmMedium || null,
    utm_campaign: data.utmCampaign || null,
  });

  if (dbError) {
    return NextResponse.json(
      {
        error: "PERSISTENCE_ERROR",
        message: "Could not save your reservation interest right now. Please try again later.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "prelaunch",
      persisted: true,
      backendConfigured: true,
      referenceCode,
      status: "interest_registered",
      message: "Your non-binding pre-launch reservation interest has been recorded.",
    },
    { status: 201 }
  );
}
