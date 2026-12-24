import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Thermometer, Waves } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { SurfboardSection } from "@/components/three/SurfboardSection";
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
    pathname: "/surf/rentals",
    title: "Surfboard & Wetsuit Rentals — TITRIT SURF CLUB Taghazout",
    description:
      "Future surfboard quiver and wetsuit rental concepts in Taghazout: soft-tops, mid-lengths, single-fin longboards, shortboards, and seasonal 3/2 & 4/3 wetsuits.",
  });
}

const QUIVER_SPEC_ROWS = [
  {
    category: "Learner Soft-Tops",
    sizes: "7'6\" – 9'0\"",
    idealFor: "First-timers & sandy beach breaks (Panorama, Tamraght)",
    notes: "High buoyancy, forgiving rails, leash & wax included",
  },
  {
    category: "TITRIT Mid-Lengths & Eggs",
    sizes: "6'10\" – 7'8\"",
    idealFor: "Progressing intermediates & cruising Banana Point",
    notes: "Easy paddle glide with smooth drawn-out turns",
  },
  {
    category: "Classic Longboards",
    sizes: "9'0\" – 9'6\"",
    idealFor: "Imsouane Bay & mellow waist-high right-handers",
    notes: "Single-fin & 2+1 setups for effortless trim",
  },
  {
    category: "Fishes & Performance Shortboards",
    sizes: "5'8\" – 6'4\"",
    idealFor: "Experienced surfers tackling faster reef/point walls",
    notes: "Thruster & twin-fin setups; damage deposit confirmed at launch",
  },
  {
    category: "Full Wetsuits (3/2 mm & 4/3 mm)",
    sizes: "XS – XXL",
    idealFor: "Atlantic water temps (16°C–18°C winter / 19°C–21°C summer)",
    notes: "Sanitized & freshwater-rinsed daily",
  },
];

export default async function SurfRentalsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow="Surf Club · Quiver & Gear"
        title="Surfboard & Wetsuit Rentals"
        subtitle="Travel light to Agadir and surf the right shape for each day's Atlantic swell. Final board inventory and MAD rental rates will be published ahead of opening."
        image="/images/surf-board-quiver.webp"
        imageAlt="Handcrafted cream, Atlantic blue, and terracotta surfboards in a cedar rack"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Surf Club", href: "/surf" },
          { label: "Rentals" },
        ]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            <div className="border border-[#FAF8F3]/15 bg-[#243239] p-7">
              <Thermometer className="h-6 w-6 text-[#E9B65C]" />
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                Atlantic Wetsuit Guide
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                <strong className="text-[#FAF8F3]">Dec – May (16°C–18°C):</strong> 4/3 mm or warm 3/2 mm full wetsuit recommended.
                <br />
                <strong className="text-[#FAF8F3]">Jun – Nov (19°C–21°C):</strong> 3/2 mm full suit or shorty depending on wind chill.
              </p>
            </div>
            <div className="border border-[#FAF8F3]/15 bg-[#243239] p-7">
              <Waves className="h-6 w-6 text-[#E9B65C]" />
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                Quiver Swap Philosophy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9FAEB5]">
                Ride a 9&apos;2&quot; log on mellow summer mornings and switch to a crisp mid-length
                when northwest groundswell pulses into the bay. Tariffs in MAD announced before opening.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#FAF8F3]/15 bg-[#243239]">
            <table className="w-full min-w-[640px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-[#FAF8F3]/15 bg-[#123F49] text-xs tracking-[0.14em] text-[#FAF8F3] uppercase">
                  <th className="p-4 text-start font-semibold">Category</th>
                  <th className="p-4 text-start font-semibold">Planned Size Range</th>
                  <th className="p-4 text-start font-semibold">Best Suited For</th>
                  <th className="p-4 text-start font-semibold">Rate (MAD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8F3]/10">
                {QUIVER_SPEC_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-[#17252B]/60">
                    <td className="p-4 font-display text-base font-semibold text-[#FAF8F3]">
                      {row.category}
                      <p className="mt-0.5 font-sans text-xs font-normal text-[#9FAEB5]">{row.notes}</p>
                    </td>
                    <td className="p-4 font-mono text-xs text-[#E9B65C]">{row.sizes}</td>
                    <td className="p-4 text-[#BAC9D1]">{row.idealFor}</td>
                    <td className="p-4 text-xs font-semibold text-[#E9B65C] uppercase">
                      {tCommon("pricingTba")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
            >
              <span>{tCommon("registerInterest")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SurfboardSection />
      <FinalCtaSection />
    </>
  );
}
