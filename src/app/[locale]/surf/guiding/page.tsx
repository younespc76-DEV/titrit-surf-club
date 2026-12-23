import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AlertTriangle, ArrowUpRight, Compass, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TAGHAZOUT_DESTINATIONS } from "@/content/explore-and-gallery";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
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
    pathname: "/surf/guiding",
    title: "Advanced Surf Guiding — TITRIT SURF CLUB Taghazout",
    description:
      "Tide-timed coastal surf guiding for experienced independent surfers along Taghazout's point breaks from Anchor Point to Imsouane.",
  });
}

export default async function SurfGuidingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  const spots = TAGHAZOUT_DESTINATIONS.filter((d) => d.kind === "surf-spot");

  return (
    <>
      <PageHero
        eyebrow="Experienced Surfers · Tide-Timed Missions"
        title="Advanced Surf Guiding"
        subtitle="Read the Souss-Massa swell window with local coastal timing — matching wind shifts, tide stages, and swell angles from Anchor Point to Imsouane."
        image="/images/surf-advanced-guiding.webp"
        imageAlt="Skilled surfer carving a glassy Atlantic right-hand point break near dark coastal rocks"
        badge="Experienced Riders Only"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Surf Club", href: "/surf" },
          { label: "Advanced Guiding" },
        ]}
      />

      {/* Dark Atmospheric Swell-Mission Layout (visually distinct from Lessons & Rentals) */}
      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="eyebrow text-[#E9B65C]">Why Local Timing Matters</p>
              <h2 className="font-editorial text-4xl font-medium">
                Same swell. Ten different coastlines.
              </h2>
              <p className="text-sm leading-relaxed text-[#F5EFE4]/80 sm:text-base">
                Along Morocco&apos;s Atlantic bend between Tamraght and Imsouane, a two-hour tide
                swing or subtle change in swell direction transforms a sleepy reef into a clean
                hundred-meter wall. Our future guiding format focuses on getting confident surfers
                to the cleanest takeoff zone safely and respectfully.
              </p>

              <div className="border border-[#C66B43]/50 bg-[#C66B43]/15 p-5 text-xs leading-relaxed text-[#FAF8F3]">
                <p className="flex items-center gap-2 font-bold text-[#E9B65C] uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  Mandatory Skill Prerequisite
                </p>
                <p className="mt-2">
                  Advanced guiding is designed strictly for confident swimmers capable of paddling
                  through heavy Atlantic surf and navigating rocky urchin-lined reef entries
                  independently.
                </p>
              </div>

              <Link
                href="/booking?package=advanced-surf-adventure"
                className="inline-flex items-center gap-2 bg-[#E9B65C] px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
              >
                <span>{tCommon("registerInterest")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {spots.map((spot) => (
                <div
                  key={spot.id}
                  className="flex flex-col justify-between border border-[#FAF8F3]/14 bg-[#123F49]/35 p-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#E9B65C]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {tLoc(spot.distanceFromTaghazout, loc)}
                      </span>
                      <Compass className="h-3.5 w-3.5 opacity-70" />
                    </div>
                    <h3 className="font-editorial text-2xl">{tLoc(spot.localizedName, loc)}</h3>
                    <p className="text-xs leading-relaxed text-[#F5EFE4]/75">
                      {tLoc(spot.description, loc)}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#FAF8F3]/12 pt-3 text-[11px] font-semibold text-[#E9B65C]">
                    {tLoc(spot.skillGuidance, loc)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
