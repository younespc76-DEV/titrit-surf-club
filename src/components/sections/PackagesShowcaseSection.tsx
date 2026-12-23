import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { tLoc } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

/**
 * Concept B — Section 05 / CURATED ESCAPES (Midnight Blue #17252B)
 * Signature Concept B full-width nocturnal horizontal editorial rows (no boxy cards):
 * gold italic numeral | uppercase package title | muted duration & highlights | right gold CTA.
 */
export function PackagesShowcaseSection() {
  const t = useTranslations("packagesSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <section
      id="packages"
      aria-labelledby="packages-showcase-heading"
      className="border-t border-[#FAF8F3]/10 bg-[#17252B] py-24 text-[#FAF8F3] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#E9B65C]">
              05 /{" "}
              {locale === "fr"
                ? "ÉVASIONS SUR MESURE"
                : locale === "ar"
                  ? t("eyebrow")
                  : "CURATED ESCAPES"}
            </span>
            <h2
              id="packages-showcase-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#FAF8F3] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  CHOOSE YOUR{" "}
                  <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                    escape.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-sm space-y-3">
            <p className="text-[15px] leading-relaxed text-[#9FAEB5]">{t("subtitle")}</p>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 border-b border-[#E9B65C] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase transition-colors hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Concept B Horizontal Nocturnal Hairline Rows */}
        <div className="border-t border-[#FAF8F3]/20">
          {SURF_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.slug} delay={(idx % 3) * 0.05}>
              <article className="group grid grid-cols-1 items-center gap-4 border-b border-[#FAF8F3]/20 px-2 py-8 -mx-2 transition-colors hover:bg-[#243239]/55 md:grid-cols-12 md:gap-6">
                <span className="font-headline text-3xl italic text-[#E9B65C] md:col-span-1 md:text-4xl rtl:not-italic">
                  0{idx + 1}
                </span>

                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F3] uppercase transition-colors group-hover:text-[#E9B65C]">
                    <Link href={`/packages/${pkg.slug}`}>{tLoc(pkg.name, locale)}</Link>
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-[#E9B65C] uppercase">
                    {tCommon("pricingTba")}
                  </p>
                </div>

                <p className="text-[15px] leading-relaxed text-[#9FAEB5] md:col-span-4">
                  <span className="font-semibold text-[#FAF8F3]">
                    {tLoc(pkg.durationLabel, locale)}
                  </span>{" "}
                  · {tLoc(pkg.description, locale)}
                </p>

                <div className="flex md:col-span-3 md:justify-end">
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-2 font-display text-[13px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase transition-colors hover:text-[#FAF8F3]"
                  >
                    <span>{tCommon("registerInterest")}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
