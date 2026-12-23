"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LIFESTYLE_EXPERIENCES } from "@/content/explore-and-gallery";
import { tLoc } from "@/lib/utils";
import { ConceptBadge, SectionHeader } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Section 9: Lifestyle & Community Storytelling
 * - Horizontal narrative reel on desktop (smooth buttons + scroll-snap, zero scroll hijacking)
 * - Natural vertical editorial rhythm on mobile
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
    const delta = (isRtl ? -direction : direction) * 420;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="lifestyle-story-heading"
      className="bg-[#FAF8F3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={<span id="lifestyle-story-heading">{t("headline")}</span>}
            subtitle={t("subtitle")}
          />

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label={tCommon("previous")}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#17252B]/20 text-[#17252B] transition-colors hover:border-[#123F49] hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label={tCommon("next")}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#17252B]/20 text-[#17252B] transition-colors hover:border-[#123F49] hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 border border-[#123F49] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
            >
              <span>{t("cta")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop horizontal snap reel / Mobile natural vertical stack */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:flex md:max-w-none md:snap-x md:snap-mandatory md:gap-7 md:overflow-x-auto md:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {LIFESTYLE_EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            className="group flex flex-col border border-[#17252B]/10 bg-[#F5EFE4] md:w-[360px] md:shrink-0 md:snap-start lg:w-[400px]"
          >
            <div className="editorial-image-wrap relative aspect-[4/3]">
              <img
                src={exp.image}
                alt={tLoc(exp.title, locale)}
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
              <span className="absolute bottom-3 end-3 bg-[#17252B]/80 px-2.5 py-0.5 font-mono text-[11px] text-[#E9B65C]">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="space-y-3 p-6">
              <p className="eyebrow text-[#A44F2C]">{tLoc(exp.category, locale)}</p>
              <h3 className="font-editorial text-2xl font-medium text-[#17252B]">
                {tLoc(exp.title, locale)}
              </h3>
              <p className="text-sm leading-relaxed text-[#46575E]">
                {tLoc(exp.description, locale)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
