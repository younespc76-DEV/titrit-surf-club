"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { cn, tLoc } from "@/lib/utils";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept B — Section 02 / STAY & ARCHITECTURE (Midnight Elevated #243239)
 * Nocturnal sanctuary spread: large 7-col room concept + 5-col Starlight Gold hairline index.
 */
export function StayShowcaseSection() {
  const t = useTranslations("staySection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const [activeIdx, setActiveIdx] = useState(1);

  const activeRoom = ACCOMMODATIONS[activeIdx] || ACCOMMODATIONS[0]!;

  return (
    <section
      id="stay"
      aria-labelledby="stay-showcase-heading"
      className="border-t border-[#FAF8F3]/10 bg-[#243239] py-24 text-[#FAF8F3] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Nocturnal Header Split */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow mb-4 block text-[#E9B65C]">02 / {t("eyebrow")}</span>
            <h2
              id="stay-showcase-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#FAF8F3] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  WAKE UP BY THE{" "}
                  <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                    atlantic.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#9FAEB5] lg:text-end">
              {t("subtitle")}
            </p>
            <Link
              href="/stay"
              className="inline-flex items-center gap-2 border-b border-[#E9B65C] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase transition-colors hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 7-Col Featured Architectural Concept + 5-Col Interactive Index */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Link
              href={`/stay/${activeRoom.slug}`}
              className="editorial-image-wrap group relative block h-[340px] w-full border border-[#FAF8F3]/15 sm:h-[520px]"
            >
              <img
                src={activeRoom.heroImage}
                alt={tLoc(activeRoom.gallery[0]?.alt || activeRoom.name, locale)}
                width={1200}
                height={864}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 start-4">
                <ConceptBadge label={tCommon("conceptImageLabel")} />
              </div>
            </Link>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow text-[#9FAEB5]">
                WHITEWASHED LIME · CEDAR WOOD · HANDMADE CERAMICS
              </span>
              <span className="eyebrow text-[#E9B65C]">
                {tLoc(activeRoom.guestCapacityLabel, locale)} · {tCommon("pricingTba")}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#9FAEB5]">✦ {t("conceptDisclaimer")}</p>
          </div>

          <div className="flex flex-col lg:col-span-5">
            {ACCOMMODATIONS.map((room, idx) => {
              const selected = idx === activeIdx;
              return (
                <div
                  key={room.slug}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "group border-t border-[#FAF8F3]/15 py-5 transition-colors last:border-b",
                    selected ? "border-s-2 border-s-[#E9B65C] bg-[#17252B]/80 px-4 -mx-4" : ""
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className="text-start font-display text-xl font-semibold tracking-tight text-[#FAF8F3] uppercase transition-colors group-hover:text-[#E9B65C] sm:text-2xl"
                      >
                        {tLoc(room.name, locale)}
                      </button>
                      <p className="text-[14px] leading-relaxed text-[#9FAEB5]">
                        {tLoc(room.tagline, locale)}
                      </p>
                      <Link
                        href={`/stay/${room.slug}`}
                        className="inline-flex items-center gap-1 pt-1 text-[11px] font-bold tracking-[0.16em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
                      >
                        <span>{tCommon("viewDetails")}</span>
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>

                    <span className="shrink-0 font-headline text-3xl italic text-[#E9B65C] rtl:not-italic">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
