import { z } from "zod";
import { ACCOMMODATIONS } from "@/content/accommodations";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const surfExperienceEnum = z.enum([
  "first-time",
  "beginner",
  "intermediate",
  "advanced",
]);

export const localeEnum = z.enum(["en", "fr", "ar"]).default("en");

export const bookingRequestSchema = z
  .object({
    checkIn: z.string().regex(isoDateRegex, "Valid check-in date (YYYY-MM-DD) is required"),
    checkOut: z.string().regex(isoDateRegex, "Valid check-out date (YYYY-MM-DD) is required"),
    flexibleDates: z.boolean().optional().default(false),
    accommodationSlug: z.string().min(2, "Please select an accommodation category"),
    guestCount: z.coerce.number().int().min(1, "At least 1 guest required").max(12, "Maximum 12 guests per inquiry"),
    packageSlug: z.string().optional().nullable(),
    optionalActivities: z.array(z.string().max(80)).max(10).optional().default([]),
    fullName: z.string().trim().min(2, "Full name must be at least 2 characters").max(120),
    email: z.string().trim().email("Please provide a valid email address").max(160),
    phone: z.string().trim().min(6, "Please enter a valid phone or WhatsApp number").max(40),
    country: z.string().trim().min(2, "Country is required").max(80),
    surfExperience: surfExperienceEnum,
    specialRequests: z.string().trim().max(1000).optional().default(""),
    marketingConsent: z.boolean().optional().default(false),
    locale: localeEnum,
    utmSource: z.string().max(80).optional(),
    utmMedium: z.string().max(80).optional(),
    utmCampaign: z.string().max(80).optional(),
    /** Honeypot field — must stay blank for genuine human submissions */
    website: z.string().max(0).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const start = new Date(data.checkIn);
    const end = new Date(data.checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkIn"],
        message: "Invalid date format",
      });
      return;
    }
    if (end <= start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkOut"],
        message: "Check-out date must be after check-in date",
      });
    }
    const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (nights > 90) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkOut"],
        message: "Stays longer than 90 nights require a custom contact inquiry",
      });
    }
    const acc = ACCOMMODATIONS.find((a) => a.slug === data.accommodationSlug && a.bookableUnit);
    if (!acc) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["accommodationSlug"],
        message: "Selected accommodation category is not bookable",
      });
    } else if (data.guestCount > acc.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guestCount"],
        message: `Selected room supports up to ${acc.maxGuests} guests`,
      });
    }
  });

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export const contactMessageSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Please provide a valid email address").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  subject: z.string().trim().min(3, "Subject is required").max(140),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2500),
  locale: localeEnum,
  website: z.string().max(0).optional().default(""),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address").max(160),
  fullName: z.string().trim().max(120).optional().default(""),
  locale: localeEnum,
  source: z.string().trim().max(60).optional().default("website"),
  consentGranted: z.literal(true, {
    error: "Explicit consent is required for marketing updates",
  }),
  website: z.string().max(0).optional().default(""),
});

export type NewsletterSubscribeInput = z.infer<typeof newsletterSubscribeSchema>;

export const availabilityQuerySchema = z
  .object({
    checkIn: z.string().regex(isoDateRegex),
    checkOut: z.string().regex(isoDateRegex),
    accommodationSlug: z.string().min(2),
    guestCount: z.coerce.number().int().min(1).max(12).default(1),
  })
  .refine((d) => new Date(d.checkOut) > new Date(d.checkIn), {
    message: "Check-out must be after check-in",
    path: ["checkOut"],
  });

export const siteSettingsUpdateSchema = z
  .object({
    siteMode: z.enum(["prelaunch", "live"]),
    confirmedAddress: z.string().trim().max(250).optional().nullable(),
    contactEmail: z.string().trim().email().optional().nullable().or(z.literal("")),
    contactPhone: z.string().trim().max(40).optional().nullable(),
    whatsappNumber: z.string().trim().max(40).optional().nullable(),
    instagramUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
    livePaymentsEnabled: z.boolean().optional().default(false),
    showPublicReviews: z.boolean().optional().default(false),
  })
  .superRefine((data, ctx) => {
    if (data.siteMode === "live") {
      if (!data.confirmedAddress || data.confirmedAddress.length < 8) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["confirmedAddress"],
          message: "Confirmed Taghazout property address is required before activating Live Mode.",
        });
      }
      if (!data.contactEmail) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactEmail"],
          message: "Confirmed business email is required before activating Live Mode.",
        });
      }
    }
  });
