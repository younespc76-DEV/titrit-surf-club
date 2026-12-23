import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Clock, Compass } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { tLoc } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { ConceptBadge, SectionHeader } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

export function PackagesShowcaseSection() {
  const t = useTranslations("packagesSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <section
      aria-labelledby="packages-showcase-heading"
      className="bg-[#F5EFE4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#17252B]/12 pb-12 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={<span id="packages-showcase-heading">{t("headline")}</span>}
            subtitle={t("subtitle")}
          />
          <Link
            href="/packages"
            className="inline-flex shrink-0 items-center gap-2 border border-[#123F49] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
          >
            <span>{t("viewAll")}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Editorial Asymmetric Package Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SURF_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.slug} delay={(idx % 3) * 0.08}>
              <article className="group flex h-full flex-col border border-[#17252B]/12 bg-[#FAF8F3] transition-colors hover:border-[#C66B43]">
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="editorial-image-wrap relative block aspect-[4/3]"
                >
                  <img
                    src={pkg.heroImage}
                    alt={tLoc(pkg.name, locale)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tLoc(pkg.highlightTag, locale)} />
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-6 p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#A44F2C]">
                      <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider uppercase">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {tLoc(pkg.durationLabel, locale)}
                      </span>
                      <span className="font-mono text-[#17252B]/45">0{idx + 1}</span>
                    </div>

                    <h3 className="font-editorial text-2xl font-medium text-[#17252B] transition-colors group-hover:text-[#123F49]">
                      <Link href={`/packages/${pkg.slug}`}>{tLoc(pkg.name, locale)}</Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-[#46575E]">
                      {tLoc(pkg.description, locale)}
                    </p>

                    <div className="space-y-1.5 border-t border-[#17252B]/10 pt-4 text-xs text-[#17252B]/80">
                      <p className="flex items-start gap-2">
                        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C66B43]" aria-hidden="true" />
                        <span>{tLoc(pkg.surfSessionsSummary, locale)}</span>
                      </p>
                      <p className="ps-5 text-[#46575E]">{tLoc(pkg.mealsSummary, locale)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#17252B]/10 pt-4">
                    <span className="text-[11px] font-semibold tracking-wider text-[#123F49] uppercase">
                      {tCommon("pricingTba")}
                    </span>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold tracking-[0.14em] text-[#17252B] uppercase group-hover:text-[#A44F2C]"
                    >
                      <span>{t("cta")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
