import { NextResponse } from "next/server";
import { getActivePaymentProvider } from "@/lib/payments/interface";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-titrit-signature") || request.headers.get("x-signature");

  const provider = getActivePaymentProvider();
  const verification = provider.verifyWebhookSignature(rawBody, signature);

  if (!verification.valid || !verification.providerPaymentId || !verification.status) {
    return NextResponse.json(
      {
        error: "INVALID_WEBHOOK_SIGNATURE",
        reason: verification.reason || "Webhook rejected.",
      },
      { status: 401 }
    );
  }

  const supabase = createServiceRoleSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "BACKEND_UNAVAILABLE" }, { status: 503 });
  }

  const { data: existingPayment } = await supabase
    .from("payments")
    .select("id, booking_id, status")
    .eq("provider_payment_id", verification.providerPaymentId)
    .single();

  if (!existingPayment) {
    return NextResponse.json({ error: "PAYMENT_NOT_FOUND" }, { status: 404 });
  }

  // Idempotent guard
  if (existingPayment.status === verification.status) {
    return NextResponse.json({ ok: true, idempotent: true });
  }

  await supabase
    .from("payments")
    .update({ status: verification.status, webhook_verified: true })
    .eq("id", existingPayment.id);

  if (verification.status === "paid") {
    await supabase
      .from("bookings")
      .update({ status: "confirmed" })
      .eq("id", existingPayment.booking_id);
  }

  await supabase.from("audit_logs").insert({
    action: "payment.webhook_processed",
    entity_type: "payment",
    entity_id: existingPayment.id,
    payload: {
      provider: provider.id,
      status: verification.status,
      eventId: verification.eventId || null,
    },
  });

  return NextResponse.json({ ok: true, updated: true });
}
