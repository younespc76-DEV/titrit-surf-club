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

      <section className="bg-[#F5EFE4] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#17252B]">{tLoc(pkg.description, loc)}</p>

            {/* Key Pillar Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Accommodation", val: tLoc(pkg.accommodationSummary, loc) },
                { label: "Surf Program", val: tLoc(pkg.surfSessionsSummary, loc) },
                { label: "Equipment", val: tLoc(pkg.equipmentSummary, loc) },
                { label: "Meals & Hospitality", val: tLoc(pkg.mealsSummary, loc) },
              ].map((cell) => (
                <div key={cell.label} className="border border-[#17252B]/12 bg-[#FAF8F3] p-5">
                  <p className="eyebrow text-[#A44F2C]">{cell.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#17252B]">{cell.val}</p>
                </div>
              ))}
            </div>

            {/* Included vs Excluded */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-[#17252B]/12 bg-[#FAF8F3] p-6">
                <h2 className="font-editorial text-2xl text-[#17252B]">Planned Inclusions</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#17252B]/85">
                  {(pkg.included[loc] || pkg.included.en).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#123F49]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#17252B]/12 bg-[#FAF8F3] p-6">
                <h2 className="font-editorial text-2xl text-[#17252B]">Not Included</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#46575E]">
                  {(pkg.excluded[loc] || pkg.excluded.en).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#C66B43]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="border border-[#17252B]/12 bg-[#FAF8F3] p-6">
              <h2 className="font-editorial text-2xl text-[#17252B]">
                Optional Coastal &amp; Cultural Add-Ons
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {(pkg.optionalActivities[loc] || pkg.optionalActivities.en).map((opt) => (
                  <span
                    key={opt}
                    className="inline-flex items-center gap-1.5 border border-[#123F49]/25 bg-[#F5EFE4] px-3.5 py-2 text-xs font-medium text-[#17252B]"
                  >
                    <PlusCircle className="h-3.5 w-3.5 text-[#C66B43]" />
                    <span>{opt}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-[#17252B]/15 bg-[#17252B] p-7 text-[#FAF8F3]">
              <ConceptBadge label={tLoc(pkg.highlightTag, loc)} />
              <div className="space-y-1">
                <p className="inline-flex items-center gap-2 text-xs text-[#E9B65C]">
                  <Clock className="h-3.5 w-3.5" />
                  {tLoc(pkg.durationLabel, loc)}
                </p>
                <p className="font-editorial text-3xl text-[#FAF8F3]">{tCommon("pricingTba")}</p>
                <p className="text-xs leading-relaxed text-[#F5EFE4]/75">
                  Final MAD package rates and opening dates will be announced prior to launch.
                  Register non-binding interest today for early access.
                </p>
              </div>

              <Link
                href={`/booking?package=${pkg.slug}`}
                className="flex w-full items-center justify-center gap-2 bg-[#E9B65C] px-6 py-4 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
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
