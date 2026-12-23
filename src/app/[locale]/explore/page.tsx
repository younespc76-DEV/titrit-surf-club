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
    title: "Explore Taghazout & Morocco's Atlantic Coast — OUAZZI SURF CLUB",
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
      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-[#17252B]/12 bg-[#F5EFE4] p-7">
              <Plane className="h-6 w-6 text-[#C66B43]" />
              <h2 className="mt-3 font-editorial text-2xl text-[#17252B]">Airport Access (AGA)</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#46575E]">
                Agadir Al Massira International Airport lies roughly 40–50 km south of Taghazout
                — approximately 45–50 minutes by car or taxi along the coastal highway.
              </p>
            </div>
            <div className="border border-[#17252B]/12 bg-[#F5EFE4] p-7">
              <Sun className="h-6 w-6 text-[#C66B43]" />
              <h2 className="mt-3 font-editorial text-2xl text-[#17252B]">Coastal Climate</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#46575E]">
                Winter days average 20°C–22°C (nights 8°C–13°C). Summer highs average 25°C–28°C with
                cooling Atlantic breezes and minimal rainfall.
              </p>
            </div>
            <div className="border border-[#17252B]/12 bg-[#F5EFE4] p-7">
              <Thermometer className="h-6 w-6 text-[#C66B43]" />
              <h2 className="mt-3 font-editorial text-2xl text-[#17252B]">Water Temperatures</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#46575E]">
                Dec–May: 16°C–18°C (4/3 or 3/2 mm wetsuit). Jun–Nov: 19°C–21°C (3/2 mm suit or
                shorty). Ocean conditions vary daily.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#17252B]/15 bg-[#FAF8F3]">
            <table className="w-full min-w-[700px] border-collapse text-start text-sm">
              <thead>
                <tr className="bg-[#123F49] text-xs tracking-[0.14em] text-[#FAF8F3] uppercase">
                  <th className="p-4 text-start font-semibold">Destination</th>
                  <th className="p-4 text-start font-semibold">{t("distanceLabel")}</th>
                  <th className="p-4 text-start font-semibold">{t("driveLabel")}</th>
                  <th className="p-4 text-start font-semibold">{t("levelLabel")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#17252B]/10">
                {TAGHAZOUT_DESTINATIONS.map((spot) => (
                  <tr key={spot.id} className="hover:bg-[#F5EFE4]/60">
                    <td className="p-4 font-editorial text-lg font-medium text-[#17252B]">
                      {tLoc(spot.localizedName, loc)}
                    </td>
                    <td className="p-4 text-[#46575E]">
                      {tLoc(spot.distanceFromTaghazout, loc)}
                    </td>
                    <td className="p-4 text-[#46575E]">{tLoc(spot.driveTime, loc)}</td>
                    <td className="p-4 text-xs font-medium text-[#123F49]">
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
