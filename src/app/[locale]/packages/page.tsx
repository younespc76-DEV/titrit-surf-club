import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { tLoc } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ConceptBadge } from "@/components/ui/BrandMarks";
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
    pathname: "/packages",
    title: "Surf Packages Concepts — OUAZZI SURF CLUB | Taghazout, Morocco",
    description:
      "Compare future OUAZZI SURF CLUB stay & surf concepts: Surf & Stay, Beginner Surf Week, Advanced Surf Adventure, Digital Nomad Stay, Surf & Yoga Retreat, and Weekend Escape.",
  });
}

export default async function PackagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "fr" || locale === "ar" ? locale : "en") as Locale;
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: "packagesSection" });
  const tCommon = await getTranslations({ locale: loc, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("headline")}
        subtitle={t("subtitle")}
        image="/images/hero-atlantic-surf.webp"
        imageAlt="Golden hour Atlantic waves peeling toward Taghazout cliffs"
        badge={tCommon("prelaunchBadge")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
      />

      <section className="bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SURF_PACKAGES.map((pkg, idx) => (
              <article
                key={pkg.slug}
                className="flex flex-col border border-[#FAF8F3]/15 bg-[#243239]"
              >
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="editorial-image-wrap relative block aspect-[4/3]"
                >
                  <img
                    src={pkg.heroImage}
                    alt={tLoc(pkg.name, loc)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tLoc(pkg.highlightTag, loc)} />
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-6 p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9B65C] uppercase">
                        <Clock className="h-3.5 w-3.5" />
                        {tLoc(pkg.durationLabel, loc)}
                      </p>
                      <span className="font-headline text-2xl italic text-[#E9B65C] rtl:not-italic">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase">
                      <Link href={`/packages/${pkg.slug}`} className="hover:text-[#E9B65C]">
                        {tLoc(pkg.name, loc)}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#9FAEB5]">
                      {tLoc(pkg.description, loc)}
                    </p>

                    <ul className="space-y-2 border-t border-[#FAF8F3]/12 pt-4 text-xs text-[#BAC9D1]">
                      {(pkg.included[loc] || pkg.included.en).slice(0, 4).map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E9B65C]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF8F3]/12 pt-5">
                    <span className="text-xs font-semibold text-[#E9B65C] uppercase">
                      {tCommon("pricingTba")}
                    </span>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E9B65C] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
                    >
                      <span>{tCommon("viewDetails")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
