import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Check, Clock, PlusCircle, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getPackageBySlug, SURF_PACKAGES } from "@/content/surf-and-packages";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

export function generateStaticParams() {
  return SURF_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};
  return buildLocalizedMetadata({
    locale: loc,
    pathname: `/packages/${pkg.slug}`,
    title: `${tLoc(pkg.name, loc)} — OUAZZI SURF CLUB Taghazout`,
    description: tLoc(pkg.description, loc),
    ogImage: pkg.heroImage,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow={tLoc(pkg.durationLabel, loc)}
        title={tLoc(pkg.name, loc)}
        subtitle={tLoc(pkg.subtitle, loc)}
        image={pkg.heroImage}
        imageAlt={tLoc(pkg.name, loc)}
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Packages", href: "/packages" },
          { label: tLoc(pkg.name, loc) },
        ]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#FAF8F3]">{tLoc(pkg.description, loc)}</p>

            {/* Key Pillar Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Accommodation", val: tLoc(pkg.accommodationSummary, loc) },
                { label: "Surf Program", val: tLoc(pkg.surfSessionsSummary, loc) },
                { label: "Equipment", val: tLoc(pkg.equipmentSummary, loc) },
                { label: "Meals & Hospitality", val: tLoc(pkg.mealsSummary, loc) },
              ].map((cell) => (
                <div key={cell.label} className="border border-[#FAF8F3]/15 bg-[#243239] p-5">
                  <p className="eyebrow text-[#E9B65C]">{cell.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/90">{cell.val}</p>
                </div>
              ))}
            </div>

            {/* Included vs Excluded */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
                <h2 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                  Planned Inclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/90">
                  {(pkg.included[loc] || pkg.included.en).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
                <h2 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                  Not Included
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#9FAEB5]">
                  {(pkg.excluded[loc] || pkg.excluded.en).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#F69166]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
              <h2 className="font-display text-xl font-semibold text-[#FAF8F3] uppercase">
                Optional Coastal &amp; Cultural Add-Ons
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {(pkg.optionalActivities[loc] || pkg.optionalActivities.en).map((opt) => (
                  <span
                    key={opt}
                    className="inline-flex items-center gap-1.5 border border-[#FAF8F3]/15 bg-[#17252B] px-3.5 py-2 text-xs font-medium text-[#FAF8F3]"
                  >
                    <PlusCircle className="h-3.5 w-3.5 text-[#E9B65C]" />
                    <span>{opt}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-[#FAF8F3]/15 bg-[#123F49] p-7 text-[#FAF8F3]">
              <ConceptBadge label={tLoc(pkg.highlightTag, loc)} />
              <div className="space-y-1">
                <p className="inline-flex items-center gap-2 text-xs text-[#E9B65C]">
                  <Clock className="h-3.5 w-3.5" />
                  {tLoc(pkg.durationLabel, loc)}
                </p>
                <p className="font-display text-2xl font-semibold text-[#FAF8F3]">
                  {tCommon("pricingTba")}
                </p>
                <p className="text-xs leading-relaxed text-[#BAC9D1]">
                  Final MAD package rates and opening dates will be announced prior to launch.
                  Register non-binding interest today for early access.
                </p>
              </div>

              <Link
                href={`/booking?package=${pkg.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E9B65C] px-6 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
              >
                <span>{tCommon("registerInterest")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
