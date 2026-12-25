"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_SERVICES } from "@/content/surf-and-packages";
import { cn, tLoc } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 03 / THE SURF CLUB (Atlantic Blue #123F49)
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
      className="relative overflow-hidden bg-[#123F49] py-24 text-[#FAF8F3] sm:py-32"
    >
      {/* Concept A Subtle Ocean-Mist Wave Linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        className="pointer-events-none absolute bottom-0 left-0 w-full text-[#224C57] opacity-55"
        fill="none"
      >
        <path
          d="M0 80 C240 10 480 150 720 80 C960 10 1200 150 1440 80"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M0 110 C240 40 480 180 720 110 C960 40 1200 180 1440 110"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left 6 Columns */}
          <div className="relative z-20 lg:col-span-6">
            <span className="eyebrow mb-4 block text-[#E9B65C]">03 / {t("eyebrow")}</span>

            <h2
              id="surf-experience-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#FAF8F3] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  EVERY WAVE IS A NEW{" "}
                  <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                    beginning.
                  </span>
                </>
              )}
            </h2>

            <p className="mt-6 max-w-prose text-base leading-[1.68] text-[#9FAEB5] sm:text-lg">
              {t("subtitle")}
            </p>

            {/* Concept A 2x2 Numbered Disciplines */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#FAF8F3]/20 pt-8 sm:grid-cols-2">
              {SURF_SERVICES.map((svc, idx) => {
                const isSelected = svc.id === active.id;
                return (
                  <div
                    key={svc.id}
                    onMouseEnter={() => setActiveId(svc.id)}
                    className={cn(
                      "border-s-2 ps-4 transition-colors",
                      isSelected ? "border-[#E9B65C]" : "border-[#FAF8F3]/20"
                    )}
                  >
                    <span className="eyebrow block text-[#E9B65C]">0{idx + 1}</span>
                    <Link
                      href={svc.route}
                      className="mt-1 block font-display text-lg font-semibold text-[#FAF8F3] uppercase transition-colors hover:text-[#E9B65C]"
                    >
                      {tLoc(svc.title, locale)}
                    </Link>
                    <p className="mt-1 text-xs leading-relaxed text-[#9FAEB5]">
                      {tLoc(svc.summary, locale)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/surf"
                className="inline-flex items-center gap-2 rounded-full bg-[#E9B65C] px-8 py-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
              >
                <span>{t("lessonsCta")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/surf/rentals"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-6 py-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
              >
                <span>{t("rentalsCta")}</span>
              </Link>
            </div>
          </div>

          {/* Right 6 Columns: Crisp Editorial Surf Image + Concept A Overlapping Gold Star */}
          <div className="relative lg:col-span-6">
            <div className="relative">
              <div className="editorial-image-wrap relative h-[420px] w-full sm:h-[560px]">
                <img
                  src={assetUrl(active.image)}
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

              <TitritStar
                className="pointer-events-none absolute -top-7 -end-5 hidden h-20 w-20 sm:block lg:-top-9 lg:-end-9 lg:h-24 lg:w-24"
                color="#E9B65C"
              />
            </div>

            {/* Honest Atlantic Ocean Safety Note */}
            <div className="mt-5 flex items-start gap-3 border border-[#FAF8F3]/15 bg-[#17252B]/65 p-4 text-xs leading-relaxed text-[#FAF8F3]/85">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" aria-hidden="true" />
              <p>{t("safetyReminder")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
