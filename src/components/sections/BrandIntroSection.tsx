"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { assetUrl } from "@/lib/assets";
import { Reveal } from "@/components/animations/Reveal";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 01 / THE TITRIT SPIRIT (Warm Sand #F5EFE4)
 */
export function BrandIntroSection() {
  const t = useTranslations("intro");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <section
      id="brand-story"
      aria-labelledby="brand-intro-heading"
      className="bg-[#F5EFE4] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 5-Column Editorial Stack */}
          <div className="flex flex-col gap-7 pt-2 lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2.5">
                <TitritStar className="h-4 w-4" color="#974722" />
                <span className="eyebrow text-[#974722]">01 / {t("eyebrow")}</span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h2
                id="brand-intro-heading"
                className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-5xl lg:text-[4.25rem]"
              >
                <span className="block">{t("headlineLine1")}</span>
                <span className="mt-1 block font-headline font-medium lowercase italic text-[#123F49] rtl:not-italic">
                  {t("headlineLine2")}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="max-w-prose space-y-4 text-base leading-[1.7] text-[#49473F] sm:text-lg">
                <p>{t("lead")}</p>
                <p className="text-[15px]">{t("body")}</p>
              </div>
            </Reveal>

            {/* Concept A Amazigh Lexicon Strip */}
            <Reveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[#CBC6BC] pt-6">
                <div>
                  <span className="eyebrow block text-[#49473F]">AMAZIGH WORD</span>
                  <span className="mt-1 block font-display text-2xl font-semibold text-[#123F49]">
                    <span className="font-tifinagh font-normal">ⵜⵉⵜⵔⵉⵜ</span> · TITRIT
                  </span>
                </div>
                <div>
                  <span className="eyebrow block text-[#49473F]">MEANING</span>
                  <span className="mt-1 block font-headline text-3xl italic text-[#17252B] rtl:not-italic">
                    {locale === "fr"
                      ? "Étoile Guide"
                      : locale === "ar"
                        ? "النجمة الهادية"
                        : "Guiding Star"}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                href="/about"
                className="inline-flex w-fit items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase transition-colors hover:border-[#974722] hover:text-[#974722]"
              >
                <span>{t("cta")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Right 7-Column Asymmetric Overlapping Photography */}
          <div className="relative pb-20 sm:pb-24 lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="ms-auto w-full sm:w-4/5">
                <div className="editorial-image-wrap relative aspect-[4/5] w-full sm:h-[600px] sm:aspect-auto">
                  <img
                    src={assetUrl("/images/brand-amazigh-coast.webp")}
                    alt="Handwoven Amazigh wool rug beside a cream surfboard against sunlit Moroccan tadelakt plaster"
                    width={864}
                    height={1152}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tCommon("conceptImageLabel")} />
                  </div>
                </div>
                <p className="eyebrow mt-2.5 text-end text-[#49473F]">
                  FIG 01 — AMAZIGH CRAFT &amp; ATLANTIC SURF CULTURE
                </p>
              </div>

              <div className="mt-6 w-3/4 border-8 border-[#F5EFE4] sm:absolute sm:bottom-0 sm:start-0 sm:mt-0 sm:w-3/5">
                <div className="editorial-image-wrap relative h-56 w-full sm:h-64">
                  <img
                    src={assetUrl("/images/lifestyle-tea-culture.webp")}
                    alt="Traditional Moroccan mint tea poured in warm coastal light"
                    width={1400}
                    height={931}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
