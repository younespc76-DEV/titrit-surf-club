"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { cn, tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 02 / STAY & ARCHITECTURE (Off White #FAF8F3)
 * Interactive asymmetric editorial spread: large left architectural concept + right numbered hairline index.
 */
export function StayShowcaseSection() {
  const t = useTranslations("staySection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const [activeIdx, setActiveIdx] = useState(1); // Default to Private Double Ocean Room concept

  const activeRoom = ACCOMMODATIONS[activeIdx] || ACCOMMODATIONS[0]!;

  return (
    <section
      id="stay"
      aria-labelledby="stay-showcase-heading"
      className="border-t border-[#CBC6BC] bg-[#FAF8F3] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Concept A Header Split */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow mb-4 block text-[#974722]">02 / {t("eyebrow")}</span>
            <h2
              id="stay-showcase-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  WAKE UP BY THE{" "}
                  <span className="font-headline font-medium lowercase italic text-[#974722]">
                    atlantic.
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#49473F] lg:text-end">
              {t("subtitle")}
            </p>
            <Link
              href="/stay"
              className="inline-flex items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase transition-colors hover:border-[#974722] hover:text-[#974722]"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Concept A 7-Col Hero Photo + 5-Col Numbered Hairline Room List */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Link
              href={`/stay/${activeRoom.slug}`}
              className="editorial-image-wrap group relative block h-[340px] w-full sm:h-[520px]"
            >
              <img
                src={assetUrl(activeRoom.heroImage)}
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
              <span className="eyebrow text-[#49473F]">
                WHITEWASHED LIME · CEDAR WOOD · HANDMADE CERAMICS
              </span>
              <span className="eyebrow text-[#974722]">
                {tLoc(activeRoom.guestCapacityLabel, locale)} · {tCommon("pricingTba")}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#49473F]">✦ {t("conceptDisclaimer")}</p>
          </div>

          {/* Right 5-Col Interactive Editorial Index */}
          <div className="flex flex-col lg:col-span-5">
            {ACCOMMODATIONS.map((room, idx) => {
              const selected = idx === activeIdx;
              return (
                <div
                  key={room.slug}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "group border-t border-[#CBC6BC] py-5 transition-colors last:border-b",
                    selected ? "bg-[#F5EFE4]/65 px-4 -mx-4" : ""
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className="text-start font-display text-xl font-semibold tracking-tight text-[#17252B] uppercase transition-colors group-hover:text-[#123F49] sm:text-2xl"
                      >
                        {tLoc(room.name, locale)}
                      </button>
                      <p className="text-[14px] leading-relaxed text-[#49473F]">
                        {tLoc(room.tagline, locale)}
                      </p>
                      <Link
                        href={`/stay/${room.slug}`}
                        className="inline-flex items-center gap-1 pt-1 text-[11px] font-bold tracking-[0.16em] text-[#123F49] uppercase hover:text-[#974722]"
                      >
                        <span>{tCommon("viewDetails")}</span>
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 font-headline text-3xl italic transition-colors rtl:not-italic",
                        selected ? "text-[#123F49]" : "text-[#974722]"
                      )}
                    >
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
