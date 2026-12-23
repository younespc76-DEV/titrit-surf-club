import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { bookingRequestSchema } from "@/lib/validation/schemas";
import { checkRateLimit, extractClientIp } from "@/lib/security/rate-limit";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { generateReferenceCode } from "@/lib/utils";
import { getActivePaymentProvider } from "@/lib/payments/interface";

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const limit = checkRateLimit(`booking:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: "Too many booking requests. Please wait a minute." },
      { status: 429 }
    );
  }

  if (siteConfig.mode === "prelaunch") {
    return NextResponse.json(
      {
        error: "PRELAUNCH_MODE_ACTIVE",
        message:
          "Live confirmed bookings and payments are disabled while TITRIT SURF CLUB is in pre-launch mode. Please submit via /api/interest instead.",
      },
      { status: 409 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "INVALID_JSON", message: "Malformed JSON request." },
      { status: 400 }
    );
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_FAILED",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = createServiceRoleSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error: "BACKEND_UNAVAILABLE",
        message:
          "Booking database is not configured. Live reservations cannot be confirmed without a connected database.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const referenceCode = generateReferenceCode("TIT");

  const { data: rpcRows, error: rpcError } = await supabase.rpc("create_booking_transactional", {
    p_reference_code: referenceCode,
    p_full_name: data.fullName,
    p_email: data.email,
    p_phone: data.phone,
    p_country: data.country,
    p_accommodation_slug: data.accommodationSlug,
    p_package_slug: data.packageSlug || null,
    p_check_in: data.checkIn,
    p_check_out: data.checkOut,
    p_guest_count: data.guestCount,
    p_surf_experience: data.surfExperience,
    p_special_requests: data.specialRequests || null,
    p_locale: data.locale,
  });

  if (rpcError) {
    const msg = rpcError.message || "Booking could not be completed.";
    const status =
      msg.includes("NO_AVAILABILITY") || msg.includes("AVAILABILITY_CONFLICT")
        ? 409
        : msg.includes("PRELAUNCH_MODE_ACTIVE")
          ? 409
          : 400;
    return NextResponse.json({ error: "BOOKING_REJECTED", message: msg }, { status });
  }

  const created = Array.isArray(rpcRows) ? rpcRows[0] : rpcRows;
  const provider = getActivePaymentProvider();
  const paymentIntent = await provider.createPaymentIntent({
    bookingId: created.booking_id,
    referenceCode: created.reference_code,
    amountMad: Number(created.total_mad),
    customerEmail: data.email,
    idempotencyKey: `booking-${created.booking_id}`,
    returnUrl: `${siteConfig.url}/booking?ref=${created.reference_code}`,
  });

  return NextResponse.json(
    {
      ok: true,
      mode: "live",
      bookingId: created.booking_id,
      referenceCode: created.reference_code,
      totalMad: Number(created.total_mad),
      currency: "MAD",
      status: created.booking_status,
      payment: paymentIntent,
    },
    { status: 201 }
  );
}
