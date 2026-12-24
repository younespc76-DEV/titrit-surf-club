import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { availabilityQuerySchema } from "@/lib/validation/schemas";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { getAccommodationBySlug } from "@/content/accommodations";
import { calculateNights } from "@/lib/utils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = availabilityQuerySchema.safeParse({
    checkIn: searchParams.get("checkIn"),
    checkOut: searchParams.get("checkOut"),
    accommodationSlug: searchParams.get("accommodationSlug"),
    guestCount: searchParams.get("guestCount") ?? 1,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "INVALID_QUERY", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { checkIn, checkOut, accommodationSlug, guestCount } = parsed.data;
  const nights = calculateNights(checkIn, checkOut);
  const acc = getAccommodationBySlug(accommodationSlug);

  if (!acc || !acc.bookableUnit) {
    return NextResponse.json(
      { error: "UNKNOWN_ACCOMMODATION", message: "Accommodation category is not bookable." },
      { status: 404 }
    );
  }

  if (guestCount > acc.maxGuests) {
    return NextResponse.json(
      {
        available: false,
        reason: "CAPACITY_EXCEEDED",
        maxGuests: acc.maxGuests,
        nights,
      },
      { status: 200 }
    );
  }

  if (siteConfig.mode === "prelaunch") {
    return NextResponse.json({
      mode: "prelaunch",
      available: null,
      status: "prelaunch_interest_only",
      nights,
      currency: "MAD",
      estimatedTotalMad: null,
      message:
        "Live room availability and confirmed MAD rates will be activated once TITRIT SURF CLUB opens.",
    });
  }

  const supabase = createServiceRoleSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "BACKEND_UNAVAILABLE", message: "Availability service is not connected." },
      { status: 503 }
    );
  }

  const { data: accRow } = await supabase
    .from("accommodations")
    .select("id, base_nightly_rate_mad")
    .eq("slug", accommodationSlug)
    .single();

  if (!accRow) {
    return NextResponse.json({ available: false, reason: "NOT_FOUND", nights });
  }

  const { data: units } = await supabase
    .from("accommodation_units")
    .select("id")
    .eq("accommodation_id", accRow.id)
    .eq("status", "available")
    .gte("capacity", guestCount);

  if (!units || units.length === 0) {
    return NextResponse.json({ available: false, reason: "NO_UNITS", nights });
  }

  const unitIds = units.map((u) => u.id);
  const { data: conflicts } = await supabase
    .from("availability")
    .select("unit_id")
    .in("unit_id", unitIds)
    .gte("stay_date", checkIn)
    .lt("stay_date", checkOut)
    .in("status", ["reserved", "blocked"]);

  const busyUnitIds = new Set((conflicts || []).map((c) => c.unit_id));
  const freeCount = unitIds.filter((id) => !busyUnitIds.has(id)).length;

  return NextResponse.json({
    mode: "live",
    available: freeCount > 0,
    availableUnits: freeCount,
    nights,
    currency: "MAD",
    estimatedTotalMad:
      accRow.base_nightly_rate_mad !== null ? Number(accRow.base_nightly_rate_mad) * nights : null,
  });
}
