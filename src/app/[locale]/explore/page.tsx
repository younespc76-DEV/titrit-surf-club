import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plane, Sun, Thermometer } from "lucide-react";
import { TAGHAZOUT_DESTINATIONS } from "@/content/explore-and-gallery";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ExploreTaghazoutSection } from "@/components/sections/ExploreTaghazoutSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { Locale } from "@/types/domain";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  return buildLocalizedMetadata({
    locale: loc,
    pathname: "/explore",
    title: "Explore Taghazout & Morocco's Atlantic Coast — TITRIT SURF CLUB",
    description:
      "Verified Taghazout surf spot guide, interactive map, distances, and travel logistics: Anchor Point, Panorama Beach, Hash Point, Banana Beach, Tamraght, Imsouane, Paradise Valley & Agadir.",
  });
}

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "exploreSection" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("headline")}
        subtitle={t("subtitle")}
        image="/images/explore-imsouane-bay.webp"
        imageAlt="Imsouane Bay coastline along Morocco's Atlantic ocean"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Explore Taghazout" }]}
      />

      <ExploreTaghazoutSection hideHeader />

      {/* Verified Travel Logistics & Distance Matrix */}
      <section className="border-t border-[#FAF8F3]/10 bg-[#243239] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-[#FAF8F3]/15 bg-[#17252B] p-7">
              <Plane className="h-6 w-6 text-[#E9B65C]" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                Airport Access (AGA)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                Agadir Al Massira International Airport lies roughly 40–50 km south of Taghazout
                — approximately 45–50 minutes by car or taxi along the coastal highway.
              </p>
            </div>
            <div className="border border-[#FAF8F3]/15 bg-[#17252B] p-7">
              <Sun className="h-6 w-6 text-[#E9B65C]" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                Coastal Climate
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                Winter days average 20°C–22°C (nights 8°C–13°C). Summer highs average 25°C–28°C with
                cooling Atlantic breezes and minimal rainfall.
              </p>
            </div>
            <div className="border border-[#FAF8F3]/15 bg-[#17252B] p-7">
              <Thermometer className="h-6 w-6 text-[#E9B65C]" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                Water Temperatures
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                Dec–May: 16°C–18°C (4/3 or 3/2 mm wetsuit). Jun–Nov: 19°C–21°C (3/2 mm suit or
                shorty). Ocean conditions vary daily.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#FAF8F3]/15 bg-[#17252B]">
            <table className="w-full min-w-[700px] border-collapse text-start text-sm">
              <thead>
                <tr className="bg-[#123F49] text-xs tracking-[0.14em] text-[#FAF8F3] uppercase">
                  <th className="p-4 text-start font-semibold">Destination</th>
                  <th className="p-4 text-start font-semibold">{t("distanceLabel")}</th>
                  <th className="p-4 text-start font-semibold">{t("driveLabel")}</th>
                  <th className="p-4 text-start font-semibold">{t("levelLabel")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8F3]/10">
                {TAGHAZOUT_DESTINATIONS.map((spot) => (
                  <tr key={spot.id} className="hover:bg-[#243239]/60">
                    <td className="p-4 font-display text-base font-semibold text-[#FAF8F3]">
                      {tLoc(spot.localizedName, loc)}
                    </td>
                    <td className="p-4 text-[#9FAEB5]">
                      {tLoc(spot.distanceFromTaghazout, loc)}
                    </td>
                    <td className="p-4 text-[#9FAEB5]">{tLoc(spot.driveTime, loc)}</td>
                    <td className="p-4 text-xs font-medium text-[#E9B65C]">
                      {tLoc(spot.skillGuidance, loc)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
