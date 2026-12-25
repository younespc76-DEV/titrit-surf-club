"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LIFESTYLE_EXPERIENCES } from "@/content/explore-and-gallery";
import { tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 06 / LIFE AT TITRIT (Warm Sand #F5EFE4)
 */
export function LifestyleStorySection() {
  const t = useTranslations("lifestyleSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const scrollerRef = useRef<HTMLDivElement>(null);

  const nudge = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const isRtl = document.documentElement.dir === "rtl";
    el.scrollBy({ left: (isRtl ? -direction : direction) * 420, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="lifestyle-story-heading"
      className="border-t border-[#CBC6BC] bg-[#F5EFE4] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#974722]">06 / {t("eyebrow")}</span>
            <h2
              id="lifestyle-story-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-6xl lg:text-[4.25rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  MORE THAN A{" "}
                  <span className="font-headline font-medium lowercase italic text-[#123F49]">
                    surf camp.
                  </span>
                </>
              )}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#49473F]">
              {t("subtitle")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label={tCommon("previous")}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#CBC6BC] text-[#17252B] transition-colors hover:border-[#123F49] hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label={tCommon("next")}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#CBC6BC] text-[#17252B] transition-colors hover:border-[#123F49] hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase hover:border-[#974722] hover:text-[#974722]"
            >
              <span>{t("cta")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Reel on Desktop / Natural Vertical Stack on Mobile */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 md:flex md:max-w-none md:snap-x md:snap-mandatory md:gap-7 md:overflow-x-auto md:px-16 lg:px-[max(4rem,calc((100vw-1440px)/2+4rem))]"
      >
        {LIFESTYLE_EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            className="flex flex-col border-t-2 border-[#17252B] bg-[#FAF8F3] md:w-[360px] md:shrink-0 md:snap-start lg:w-[390px]"
          >
            <div className="editorial-image-wrap relative aspect-[4/3]">
              <img
                src={assetUrl(exp.image)}
                alt={tLoc(exp.title, locale)}
                width={1200}
                height={900}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-3 start-3">
                <ConceptBadge
                  label={
                    exp.isConcept ? tCommon("conceptImageLabel") : tCommon("realLocationLabel")
                  }
                  tone={exp.isConcept ? "dark" : "light"}
                />
              </div>
            </div>

            <div className="space-y-2.5 p-6">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-[#974722]">{tLoc(exp.category, locale)}</p>
                <span className="font-headline text-xl italic text-[#974722] rtl:not-italic">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#17252B] uppercase">
                {tLoc(exp.title, locale)}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#49473F]">
                {tLoc(exp.description, locale)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
