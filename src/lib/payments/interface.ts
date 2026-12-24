import crypto from "crypto";
import { siteConfig } from "@/config/site";

export type PaymentProviderId =
  | "none"
  | "cmi_morocco"
  | "international_psp"
  | "pay_on_arrival"
  | "bank_transfer";

export type PaymentStatus =
  | "pending"
  | "authorized"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded";

export interface CreatePaymentIntentInput {
  bookingId: string;
  referenceCode: string;
  amountMad: number;
  customerEmail: string;
  idempotencyKey: string;
  returnUrl: string;
}

export interface CreatePaymentIntentResult {
  provider: PaymentProviderId;
  providerPaymentId: string | null;
  status: PaymentStatus;
  redirectUrl: string | null;
  message: string;
}

export interface RefundPaymentInput {
  providerPaymentId: string;
  amountMad: number;
  reason: string;
  idempotencyKey: string;
}

export interface RefundPaymentResult {
  success: boolean;
  providerRefundId: string | null;
  status: "pending" | "processed" | "failed";
  message: string;
}

export interface WebhookVerificationResult {
  valid: boolean;
  eventId?: string;
  providerPaymentId?: string;
  status?: PaymentStatus;
  reason?: string;
}

/**
 * Provider-agnostic payment gateway contract designed for future Moroccan
 * (e.g., CMI / licensed local PSP), international eligible PSPs, or pay-on-arrival.
 * Raw card data is NEVER collected or stored on TITRIT servers.
 */
export interface PaymentProviderAdapter {
  readonly id: PaymentProviderId;
  readonly requiresOnlineCheckout: boolean;
  createPaymentIntent(input: CreatePaymentIntentInput): Promise<CreatePaymentIntentResult>;
  verifyWebhookSignature(rawBody: string, signatureHeader: string | null): WebhookVerificationResult;
  refundPayment(input: RefundPaymentInput): Promise<RefundPaymentResult>;
}

/**
 * Safe HMAC-SHA256 webhook verification helper using constant-time comparison.
 */
export function verifyHmacSha256Signature(
  payload: string,
  signatureHeader: string | null,
  secret: string | undefined
): boolean {
  if (!signatureHeader || !secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(payload, "utf8").digest("hex");
  const normalized = signatureHeader.replace(/^sha256=/i, "").trim();
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(normalized, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

class PrelaunchDisabledProvider implements PaymentProviderAdapter {
  readonly id: PaymentProviderId = "none";
  readonly requiresOnlineCheckout = false;

  async createPaymentIntent(): Promise<CreatePaymentIntentResult> {
    return {
      provider: "none",
      providerPaymentId: null,
      status: "cancelled",
      redirectUrl: null,
      message:
        "Online payments are disabled while TITRIT SURF CLUB is in pre-launch mode or until approved payment credentials are configured.",
    };
  }

  verifyWebhookSignature(): WebhookVerificationResult {
    return { valid: false, reason: "Payments disabled in pre-launch mode." };
  }

  async refundPayment(): Promise<RefundPaymentResult> {
    return {
      success: false,
      providerRefundId: null,
      status: "failed",
      message: "No active online payment provider configured.",
    };
  }
}

class PayOnArrivalProvider implements PaymentProviderAdapter {
  readonly id: PaymentProviderId = "pay_on_arrival";
  readonly requiresOnlineCheckout = false;

  async createPaymentIntent(input: CreatePaymentIntentInput): Promise<CreatePaymentIntentResult> {
    return {
      provider: "pay_on_arrival",
      providerPaymentId: `POA-${input.referenceCode}`,
      status: "pending",
      redirectUrl: null,
      message: "Booking registered for settlement on arrival in MAD.",
    };
  }

  verifyWebhookSignature(): WebhookVerificationResult {
    return { valid: false, reason: "Pay on arrival does not emit online webhooks." };
  }

  async refundPayment(): Promise<RefundPaymentResult> {
    return {
      success: true,
      providerRefundId: null,
      status: "processed",
      message: "Manual settlement adjustment logged.",
    };
  }
}

class ConfiguredGatewayAdapter implements PaymentProviderAdapter {
  readonly id: PaymentProviderId;
  readonly requiresOnlineCheckout = true;

  constructor(providerId: "cmi_morocco" | "international_psp") {
    this.id = providerId;
  }

  async createPaymentIntent(): Promise<CreatePaymentIntentResult> {
    if (!siteConfig.features.livePaymentsEnabled) {
      return {
        provider: this.id,
        providerPaymentId: null,
        status: "cancelled",
        redirectUrl: null,
        message: "Live payments are disabled in site configuration.",
      };
    }
    const merchantId = process.env.PAYMENT_MERCHANT_ID?.trim();
    const secret = process.env.PAYMENT_API_SECRET?.trim();
    if (!merchantId || !secret) {
      return {
        provider: this.id,
        providerPaymentId: null,
        status: "failed",
        redirectUrl: null,
        message: "Gateway credentials are missing. Configure merchant credentials before enabling live checkout.",
      };
    }
    // Real gateway API call plugs in here once owner supplies signed merchant contract & sandbox credentials
    return {
      provider: this.id,
      providerPaymentId: null,
      status: "pending",
      redirectUrl: null,
      message: "Gateway adapter awaiting provider-specific endpoint activation with approved credentials.",
    };
  }

  verifyWebhookSignature(rawBody: string, signatureHeader: string | null): WebhookVerificationResult {
    const secret = process.env.PAYMENT_WEBHOOK_SECRET?.trim();
    if (!secret) {
      return { valid: false, reason: "PAYMENT_WEBHOOK_SECRET is not configured." };
    }
    const ok = verifyHmacSha256Signature(rawBody, signatureHeader, secret);
    if (!ok) {
      return { valid: false, reason: "Invalid webhook HMAC signature." };
    }
    try {
      const parsed = JSON.parse(rawBody) as {
        eventId?: string;
        providerPaymentId?: string;
        status?: PaymentStatus;
      };
      return {
        valid: true,
        eventId: parsed.eventId,
        providerPaymentId: parsed.providerPaymentId,
        status: parsed.status,
      };
    } catch {
      return { valid: false, reason: "Malformed JSON webhook body." };
    }
  }

  async refundPayment(): Promise<RefundPaymentResult> {
    return {
      success: false,
      providerRefundId: null,
      status: "pending",
      message: "Refund queued for approved payment gateway integration.",
    };
  }
}

export function getActivePaymentProvider(): PaymentProviderAdapter {
  if (!siteConfig.features.livePaymentsEnabled || siteConfig.mode === "prelaunch") {
    return new PrelaunchDisabledProvider();
  }
  const configured = (process.env.PAYMENT_PROVIDER || "none").toLowerCase().trim();
  if (configured === "pay_on_arrival") return new PayOnArrivalProvider();
  if (configured === "cmi_morocco" || configured === "international_psp") {
    return new ConfiguredGatewayAdapter(configured);
  }
  return new PrelaunchDisabledProvider();
}
