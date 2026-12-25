import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { isStaticExport } from "@/lib/assets";
import type { Locale } from "@/types/domain";

export function buildLocalizedMetadata(params: {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const cleanPath = params.pathname === "/" ? "" : params.pathname.startsWith("/") ? params.pathname : `/${params.pathname}`;
  const staticMode = isStaticExport();

  const urlFor = (loc: Locale) =>
    loc === "en" && !staticMode ? `${baseUrl}${cleanPath || "/"}` : `${baseUrl}/${loc}${cleanPath || "/"}`;

  const canonical = urlFor(params.locale);
  const ogImg = params.ogImage
    ? params.ogImage.startsWith("http")
      ? params.ogImage
      : `${baseUrl}${params.ogImage}`
    : `${baseUrl}/branding/og-image.png`;

  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical,
      languages: {
        en: urlFor("en"),
        fr: urlFor("fr"),
        ar: urlFor("ar"),
        "x-default": urlFor("en"),
      },
    },
    openGraph: {
      type: "website",
      locale: params.locale === "fr" ? "fr_MA" : params.locale === "ar" ? "ar_MA" : "en_US",
      url: canonical,
      siteName: siteConfig.brand.name,
      title: params.title,
      description: params.description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: `${siteConfig.brand.name} — ${siteConfig.brand.primarySlogan}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: [ogImg],
    },
    robots: params.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Generates verified-only JSON-LD structured data.
 * Never outputs fabricated ratings, unconfirmed street addresses, or opening hours.
 */
export function buildOrganizationJsonLd() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const sameAs = [
    siteConfig.social.instagram,
    siteConfig.social.tiktok,
    siteConfig.social.youtube,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand.name,
    alternateName: siteConfig.brand.amazighName,
    url: baseUrl,
    logo: `${baseUrl}/branding/titrit-logo-primary.png`,
    slogan: siteConfig.brand.primarySlogan,
    description:
      "Future surf hostel, surf club, and coastal travel community rooted in Amazigh heritage in Taghazout, Morocco.",
    areaServed: {
      "@type": "Place",
      name: "Taghazout, Souss-Massa, Morocco",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}
