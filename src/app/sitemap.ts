import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { isStaticExport } from "@/lib/assets";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { JOURNAL_ARTICLES } from "@/content/journal-and-faq";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticMode = isStaticExport();
  const staticPaths = [
    "",
    "/stay",
    "/surf",
    "/surf/lessons",
    "/surf/rentals",
    "/surf/guiding",
    "/packages",
    "/experiences",
    "/explore",
    "/gallery",
    "/about",
    "/journal",
    "/booking",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const dynamicPaths = [
    ...ACCOMMODATIONS.map((a) => `/stay/${a.slug}`),
    ...SURF_PACKAGES.map((p) => `/packages/${p.slug}`),
    ...JOURNAL_ARTICLES.map((j) => `/journal/${j.slug}`),
  ];

  const allPaths = [...staticPaths, ...dynamicPaths];
  const entries: MetadataRoute.Sitemap = [];

  for (const path of allPaths) {
    const enUrl = staticMode ? `${base}/en${path || "/"}` : `${base}${path || "/"}`;
    const frUrl = `${base}/fr${path}`;
    const arUrl = `${base}/ar${path}`;
    entries.push({
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1.0 : path.startsWith("/stay") || path.startsWith("/packages") ? 0.85 : 0.75,
      alternates: {
        languages: {
          en: enUrl,
          fr: frUrl,
          ar: arUrl,
        },
      },
    });
  }

  return entries;
}
