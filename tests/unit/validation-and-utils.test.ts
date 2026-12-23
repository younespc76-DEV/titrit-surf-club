import { describe, expect, it } from "vitest";
import {
  bookingRequestSchema,
  contactMessageSchema,
  newsletterSubscribeSchema,
  siteSettingsUpdateSchema,
} from "@/lib/validation/schemas";
import { calculateNights, formatLocalizedDate, generateReferenceCode, isRtlLocale } from "@/lib/utils";
import { checkRateLimit, clearRateLimitBucketsForTest } from "@/lib/security/rate-limit";
import {
  getActivePaymentProvider,
  verifyHmacSha256Signature,
} from "@/lib/payments/interface";
import crypto from "crypto";

describe("Booking & Pre-launch Validation Schemas", () => {
  const validBooking = {
    checkIn: "2027-02-10",
    checkOut: "2027-02-17",
    accommodationSlug: "private-double-rooms",
    guestCount: 2,
    packageSlug: "surf-and-stay",
    optionalActivities: ["sunset-yoga"],
    fullName: "Amine El Idrissi",
    email: "amine@example.com",
    phone: "+212600000000",
    country: "Morocco",
    surfExperience: "beginner" as const,
    specialRequests: "Arriving via Agadir airport",
    marketingConsent: true,
    locale: "en" as const,
    website: "",
  };

  it("accepts a valid reservation interest payload", () => {
    const res = bookingRequestSchema.safeParse(validBooking);
    expect(res.success).toBe(true);
  });

  it("rejects check-out on or before check-in", () => {
    const res = bookingRequestSchema.safeParse({
      ...validBooking,
      checkOut: "2027-02-10",
    });
    expect(res.success).toBe(false);
  });

  it("enforces guest capacity limits for selected room category", () => {
    const res = bookingRequestSchema.safeParse({
      ...validBooking,
      accommodationSlug: "private-double-rooms",
      guestCount: 5,
    });
    expect(res.success).toBe(false);
  });

  it("rejects non-bookable communal space slugs", () => {
    const res = bookingRequestSchema.safeParse({
      ...validBooking,
      accommodationSlug: "rooftop-terrace",
    });
    expect(res.success).toBe(false);
  });

  it("blocks honeypot spam submissions", () => {
    const res = bookingRequestSchema.safeParse({
      ...validBooking,
      website: "https://spam.example",
    });
    expect(res.success).toBe(false);
  });
});

describe("Newsletter, Contact & Live-Mode Readiness Validation", () => {
  it("requires explicit consent for newsletter subscriptions", () => {
    const rejected = newsletterSubscribeSchema.safeParse({
      email: "surfer@example.com",
      locale: "fr",
      consentGranted: false,
    });
    expect(rejected.success).toBe(false);

    const accepted = newsletterSubscribeSchema.safeParse({
      email: "surfer@example.com",
      locale: "fr",
      consentGranted: true,
    });
    expect(accepted.success).toBe(true);
  });

  it("validates contact messages properly", () => {
    expect(
      contactMessageSchema.safeParse({
        fullName: "Sofia",
        email: "sofia@example.com",
        subject: "Group Retreat",
        message: "Hello, we are planning a 6-person surf trip to Taghazout.",
        locale: "en",
      }).success
    ).toBe(true);
  });

  it("blocks activating live mode without confirmed address and email", () => {
    const res = siteSettingsUpdateSchema.safeParse({
      siteMode: "live",
      confirmedAddress: "",
      contactEmail: "",
    });
    expect(res.success).toBe(false);
  });
});

describe("Utilities, Rate Limiting & Payment Security", () => {
  it("computes stay nights, RTL flags, and reference codes", () => {
    expect(calculateNights("2027-03-01", "2027-03-08")).toBe(7);
    expect(calculateNights("2027-03-08", "2027-03-01")).toBe(0);
    expect(isRtlLocale("ar")).toBe(true);
    expect(isRtlLocale("en")).toBe(false);
    expect(generateReferenceCode("INT")).toMatch(/^INT-\d{4}-[A-Z0-9]{5}$/);
    expect(formatLocalizedDate("2026-10-15", "en")).toContain("2026");
  });

  it("enforces sliding-window IP rate limits", () => {
    clearRateLimitBucketsForTest();
    expect(checkRateLimit("test-ip", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("test-ip", 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit("test-ip", 2, 60_000).allowed).toBe(false);
  });

  it("disables live payment processing in prelaunch mode & verifies HMAC signatures", async () => {
    const provider = getActivePaymentProvider();
    expect(provider.id).toBe("none");
    const intent = await provider.createPaymentIntent({
      bookingId: "b1",
      referenceCode: "TIT-1",
      amountMad: 1000,
      customerEmail: "a@b.com",
      idempotencyKey: "k1",
      returnUrl: "http://localhost:3000/booking",
    });
    expect(intent.status).toBe("cancelled");

    const payload = JSON.stringify({ eventId: "evt_1", status: "paid" });
    const secret = "unit_test_secret_value";
    const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    expect(verifyHmacSha256Signature(payload, sig, secret)).toBe(true);
    expect(verifyHmacSha256Signature(payload, "deadbeef", secret)).toBe(false);
  });
});
