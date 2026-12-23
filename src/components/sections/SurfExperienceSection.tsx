"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_SERVICES } from "@/content/surf-and-packages";
import { cn, tLoc } from "@/lib/utils";
import { ConceptBadge, OuazziStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept B — Section 03 / THE OCEAN IS YOUR PLAYGROUND (Atlantic Blue #123F49)
 * Widescreen Cinema Band: 7-col left Atlantic surf cinema image + 5-col right copy,
 * discipline switcher, signature OUAZZI custom resin board preview row, and gold pill CTA.
 */
export function SurfExperienceSection() {
  const t = useTranslations("surfSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const [activeId, setActiveId] = useState(SURF_SERVICES[1]!.id);

  const active = SURF_SERVICES.find((s) => s.id === activeId) || SURF_SERVICES[0]!;

  return (
    <section
      id="surf"
      aria-labelledby="surf-experience-heading"
      className="relative overflow-hidden border-t border-[#FAF8F3]/10 bg-[#123F49] py-24 text-[#FAF8F3] sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left 7 Columns: Widescreen Cinema Surf Frame */}
          <div className="lg:col-span-7">
            <span className="eyebrow mb-4 block text-[#E9B65C]">
              03 /{" "}
              {locale === "fr"
                ? "L'OCÉAN EST VOTRE TERRAIN DE JEU"
                : locale === "ar"
                  ? t("eyebrow")
                  : "THE OCEAN IS YOUR PLAYGROUND"}
            </span>

            <div className="editorial-image-wrap relative h-[380px] w-full border border-[#FAF8F3]/15 sm:h-[520px]">
              <img
                src={active.image}
                alt={tLoc(active.title, locale)}
                width={1200}
                height={900}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 start-4">
                <ConceptBadge label={tCommon("conceptImageLabel")} />
              </div>
            </div>

            {/* Honest Atlantic Ocean Safety Note */}
            <div className="mt-5 flex items-start gap-3 border border-[#FAF8F3]/15 bg-[#17252B]/75 p-4 text-xs leading-relaxed text-[#FAF8F3]/90">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" aria-hidden="true" />
              <p>{t("safetyReminder")}</p>
            </div>
          </div>

          {/* Right 5 Columns: Concept B Typography, Disciplines & Signature Board Row */}
          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <h2
              id="surf-experience-heading"
              className="font-display text-3xl leading-[1.06] font-bold tracking-[-0.02em] text-[#FAF8F3] uppercase sm:text-5xl"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  GUIDED BY TIDE,{" "}
                  <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                    shaped
                  </span>{" "}
                  BY HERITAGE.
                </>
              )}
            </h2>

            <p className="text-base leading-[1.68] text-[#BAC9D1] sm:text-lg">{t("subtitle")}</p>

            {/* Compact 4-Discipline Selector */}
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              {SURF_SERVICES.map((svc, idx) => {
                const isSelected = svc.id === active.id;
                return (
                  <div
                    key={svc.id}
                    onMouseEnter={() => setActiveId(svc.id)}
                    className={cn(
                      "border-s-2 py-1 ps-3.5 transition-colors",
                      isSelected ? "border-[#E9B65C] bg-[#17252B]/40" : "border-[#FAF8F3]/20"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(svc.id)}
                      className="text-start"
                    >
                      <span className="eyebrow block text-[#E9B65C]">0{idx + 1}</span>
                      <span className="mt-0.5 block font-display text-sm font-semibold text-[#FAF8F3] uppercase">
                        {tLoc(svc.title, locale)}
                      </span>
                    </button>
                    <Link
                      href={svc.route}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
                    >
                      <span>{tCommon("learnMore")}</span>
                      <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Concept B Signature Custom Resin Board Row */}
            <div className="flex w-full items-center justify-between border-t border-[#FAF8F3]/20 pt-5">
              <div>
                <span className="eyebrow block text-[#E9B65C]">SIGNATURE MID-LENGTH</span>
                <span className="mt-0.5 block font-display text-lg font-semibold text-[#FAF8F3]">
                  OUAZZI Custom Resin Board
                </span>
              </div>
              <OuazziStar className="h-8 w-8 shrink-0" color="#E9B65C" />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/surf"
                className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-8 py-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
              >
                <span>{locale === "en" ? "Find Your Wave" : t("lessonsCta")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/surf/rentals"
                className="inline-flex items-center gap-2 border-b border-[#FAF8F3]/40 pb-1 font-display text-xs font-semibold tracking-[0.16em] text-[#FAF8F3] uppercase transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
              >
                <span>{t("rentalsCta")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
