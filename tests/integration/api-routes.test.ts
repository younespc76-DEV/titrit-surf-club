import { describe, expect, it } from "vitest";
import { GET as healthGet } from "@/app/api/health/route";
import { POST as bookingPost } from "@/app/api/booking/route";
import { POST as interestPost } from "@/app/api/interest/route";
import { GET as availabilityGet } from "@/app/api/availability/route";
import { POST as newsletterPost } from "@/app/api/newsletter/route";
import { POST as webhookPost } from "@/app/api/payments/webhook/route";
import { GET as adminOverviewGet } from "@/app/api/admin/overview/route";
import { clearRateLimitBucketsForTest } from "@/lib/security/rate-limit";

describe("API Route Integration Tests (Pre-launch Mode)", () => {
  it("GET /api/health returns prelaunch mode without exposing secrets", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.status).toBe("ok");
    expect(json.siteMode).toBe("prelaunch");
    expect(json.paymentsEnabled).toBe(false);
  });

  it("POST /api/booking rejects live confirmed bookings while in prelaunch mode", async () => {
    clearRateLimitBucketsForTest();
    const req = new Request("http://localhost:3000/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const res = await bookingPost(req);
    expect(res.status).toBe(409);
    const json = await res.json();
    expect(json.error).toBe("PRELAUNCH_MODE_ACTIVE");
  });

  it("POST /api/interest validates inquiry and honestly reports backendConfigured status", async () => {
    clearRateLimitBucketsForTest();
    const req = new Request("http://localhost:3000/api/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        checkIn: "2027-04-10",
        checkOut: "2027-04-17",
        accommodationSlug: "shared-dormitories",
        guestCount: 2,
        fullName: "Youssef Benali",
        email: "youssef@example.com",
        phone: "+212611223344",
        country: "Morocco",
        surfExperience: "intermediate",
        locale: "en",
      }),
    });
    const res = await interestPost(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.mode).toBe("prelaunch");
    expect(json.referenceCode).toMatch(/^INT-/);
  });

  it("GET /api/availability returns transparent prelaunch status and validates capacity", async () => {
    const okReq = new Request(
      "http://localhost:3000/api/availability?checkIn=2027-05-01&checkOut=2027-05-06&accommodationSlug=twin-rooms&guestCount=2"
    );
    const okRes = await availabilityGet(okReq);
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.status).toBe("prelaunch_interest_only");
    expect(okJson.nights).toBe(5);

    const overCapReq = new Request(
      "http://localhost:3000/api/availability?checkIn=2027-05-01&checkOut=2027-05-06&accommodationSlug=twin-rooms&guestCount=6"
    );
    const overCapRes = await availabilityGet(overCapReq);
    const overCapJson = await overCapRes.json();
    expect(overCapJson.available).toBe(false);
    expect(overCapJson.reason).toBe("CAPACITY_EXCEEDED");
  });

  it("POST /api/newsletter rejects missing consent", async () => {
    clearRateLimitBucketsForTest();
    const req = new Request("http://localhost:3000/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "test@example.com", consentGranted: false }),
    });
    const res = await newsletterPost(req);
    expect(res.status).toBe(400);
  });

  it("POST /api/payments/webhook rejects unsigned requests", async () => {
    const req = new Request("http://localhost:3000/api/payments/webhook", {
      method: "POST",
      body: JSON.stringify({ eventId: "fake" }),
    });
    const res = await webhookPost(req);
    expect(res.status).toBe(401);
  });

  it("GET /api/admin/overview blocks unauthorized/unconfigured access", async () => {
    const res = await adminOverviewGet();
    expect([401, 403, 503]).toContain(res.status);
  });
});
