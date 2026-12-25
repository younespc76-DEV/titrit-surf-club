import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { buildLocalizedMetadata } from "@/lib/seo/metadata";
import { assetUrl } from "@/lib/assets";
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
    title: "Surf Packages Concepts — TITRIT SURF CLUB | Taghazout, Morocco",
    description:
      "Compare future TITRIT SURF CLUB stay & surf concepts: Surf & Stay, Beginner Surf Week, Advanced Surf Adventure, Digital Nomad Stay, Surf & Yoga Retreat, and Weekend Escape.",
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

      <section className="bg-[#F5EFE4] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SURF_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className="flex flex-col border border-[#17252B]/12 bg-[#FAF8F3]"
              >
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="editorial-image-wrap relative block aspect-[4/3]"
                >
                  <img
                    src={assetUrl(pkg.heroImage)}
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
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A44F2C] uppercase">
                      <Clock className="h-3.5 w-3.5" />
                      {tLoc(pkg.durationLabel, loc)}
                    </p>
                    <h2 className="font-editorial text-3xl font-medium text-[#17252B]">
                      <Link href={`/packages/${pkg.slug}`} className="hover:text-[#123F49]">
                        {tLoc(pkg.name, loc)}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#46575E]">
                      {tLoc(pkg.description, loc)}
                    </p>

                    <ul className="space-y-2 border-t border-[#17252B]/10 pt-4 text-xs text-[#17252B]/85">
                      {(pkg.included[loc] || pkg.included.en).slice(0, 4).map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C66B43]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#17252B]/10 pt-5">
                    <span className="text-xs font-semibold text-[#123F49] uppercase">
                      {tCommon("pricingTba")}
                    </span>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1.5 bg-[#123F49] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#FAF8F3] uppercase hover:bg-[#17252B]"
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
