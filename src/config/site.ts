export type SiteMode = "prelaunch" | "live";

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    amazighName: string;
    meaning: string;
    location: string;
    region: string;
    country: string;
    primarySlogan: string;
    secondarySlogans: readonly string[];
    /** Approximate Taghazout village area center — NOT a confirmed property address */
    areaCoordinates: { lat: number; lng: number };
  };
  mode: SiteMode;
  url: string;
  defaultLocale: "en";
  locales: readonly ["en", "fr", "ar"];
  currency: {
    default: "MAD";
    multiCurrencyEnabled: boolean;
    rates: {
      EUR: number | null;
      USD: number | null;
    };
  };
  contact: {
    email: string | null;
    phone: string | null;
    whatsappNumber: string | null;
    /** Only populated when owner confirms physical address before launch */
    confirmedAddress: string | null;
  };
  social: {
    instagram: string | null;
    tiktok: string | null;
    youtube: string | null;
  };
  features: {
    liveBookingEnabled: boolean;
    livePaymentsEnabled: boolean;
    showPublicReviews: boolean;
    analyticsEnabled: boolean;
    ga4MeasurementId: string | null;
  };
}

function cleanEnv(val: string | undefined): string | null {
  const trimmed = val?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

function parseRate(val: string | undefined): number | null {
  const parsed = Number(val);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

const rawMode = (process.env.NEXT_PUBLIC_SITE_MODE || process.env.SITE_MODE || "prelaunch")
  .toLowerCase()
  .trim();
const siteMode: SiteMode = rawMode === "live" ? "live" : "prelaunch";

export const siteConfig: SiteConfig = {
  brand: {
    name: "TITRIT SURF CLUB",
    shortName: "TITRIT",
    amazighName: "ⵜⵉⵜⵔⵉⵜ",
    meaning: "Star in Tamazight",
    location: "Taghazout, Morocco",
    region: "Souss-Massa",
    country: "Morocco",
    primarySlogan: "Follow your star. Ride your wave.",
    secondarySlogans: [
      "Come for the waves. Stay for the people.",
      "An Atlantic escape with an Amazigh soul.",
      "More than a surf camp.",
      "Find your rhythm.",
      "Your next adventure starts here.",
    ],
    areaCoordinates: { lat: 30.5463, lng: -9.7078 },
  },
  mode: siteMode,
  url:
    cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ||
    cleanEnv(process.env.URL) ||
    cleanEnv(process.env.DEPLOY_PRIME_URL) ||
    "http://localhost:3000",
  defaultLocale: "en",
  locales: ["en", "fr", "ar"] as const,
  currency: {
    default: "MAD",
    multiCurrencyEnabled: process.env.NEXT_PUBLIC_ENABLE_MULTI_CURRENCY === "true",
    rates: {
      EUR: parseRate(process.env.NEXT_PUBLIC_MAD_TO_EUR_RATE),
      USD: parseRate(process.env.NEXT_PUBLIC_MAD_TO_USD_RATE),
    },
  },
  contact: {
    email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    whatsappNumber: cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    confirmedAddress: null,
  },
  social: {
    instagram: cleanEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    tiktok: cleanEnv(process.env.NEXT_PUBLIC_TIKTOK_URL),
    youtube: cleanEnv(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
  features: {
    liveBookingEnabled: siteMode === "live",
    livePaymentsEnabled: siteMode === "live" && process.env.PAYMENT_LIVE_ENABLED === "true",
    // Always hidden until authentic customer reviews exist in DB
    showPublicReviews: false,
    analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true",
    ga4MeasurementId: cleanEnv(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID),
  },
};

export function isPrelaunch(mode: SiteMode = siteConfig.mode): boolean {
  return mode === "prelaunch";
}

export function getWhatsAppUrl(prefillMessage?: string): string | null {
  const num = siteConfig.contact.whatsappNumber;
  if (!num) return null;
  const digits = num.replace(/[^0-9]/g, "");
  if (!digits) return null;
  const text = prefillMessage ? `?text=${encodeURIComponent(prefillMessage)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function formatCurrencyMAD(
  amountMad: number | null,
  locale: string,
  targetCurrency: "MAD" | "EUR" | "USD" = "MAD"
): string | null {
  if (amountMad === null || !Number.isFinite(amountMad)) return null;
  let value = amountMad;
  let currency: "MAD" | "EUR" | "USD" = "MAD";

  if (
    targetCurrency !== "MAD" &&
    siteConfig.currency.multiCurrencyEnabled &&
    siteConfig.currency.rates[targetCurrency]
  ) {
    value = Math.round(amountMad * (siteConfig.currency.rates[targetCurrency] as number));
    currency = targetCurrency;
  }

  const localeTag = locale === "ar" ? "ar-MA" : locale === "fr" ? "fr-MA" : "en-US";
  return new Intl.NumberFormat(localeTag, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
