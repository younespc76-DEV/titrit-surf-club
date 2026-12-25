import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_PACKAGES } from "@/content/surf-and-packages";
import { tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { Reveal } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 05 / SURF PACKAGES (Off White #FAF8F3)
 * Architectural border-t-2 numbered editorial gallery columns.
 */
export function PackagesShowcaseSection() {
  const t = useTranslations("packagesSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <section
      id="packages"
      aria-labelledby="packages-showcase-heading"
      className="border-t border-[#CBC6BC] bg-[#FAF8F3] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#974722]">05 / {t("eyebrow")}</span>
            <h2
              id="packages-showcase-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  FIND YOUR PERFECT{" "}
                  <span className="font-headline font-medium lowercase italic text-[#123F49]">
                    escape.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="max-w-sm space-y-3">
            <p className="text-[15px] leading-relaxed text-[#49473F]">{t("subtitle")}</p>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase hover:border-[#974722] hover:text-[#974722]"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Concept A Numbered Editorial Columns */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SURF_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.slug} delay={(idx % 3) * 0.06}>
              <article className="group flex h-full flex-col border-t-2 border-[#17252B] pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="font-display text-4xl font-semibold tracking-tight text-[#974722] sm:text-5xl">
                    0{idx + 1}
                  </span>
                  <span className="eyebrow text-[#49473F]">
                    {tLoc(pkg.durationLabel, locale)}
                  </span>
                </div>

                <Link
                  href={`/packages/${pkg.slug}`}
                  className="editorial-image-wrap mb-6 block h-64 w-full"
                >
                  <img
                    src={assetUrl(pkg.heroImage)}
                    alt={tLoc(pkg.name, locale)}
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </Link>

                <h3 className="font-display text-2xl font-semibold text-[#17252B] uppercase group-hover:text-[#123F49]">
                  <Link href={`/packages/${pkg.slug}`}>{tLoc(pkg.name, locale)}</Link>
                </h3>

                <p className="mt-2 mb-6 flex-1 text-[15px] leading-relaxed text-[#49473F]">
                  {tLoc(pkg.description, locale)}
                </p>

                <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#974722] uppercase">
                  {tCommon("pricingTba")}
                </p>

                <Link
                  href={`/packages/${pkg.slug}`}
                  className="inline-flex items-center justify-between border-t border-[#CBC6BC] pt-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase transition-colors hover:text-[#974722]"
                >
                  <span>{t("cta")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
