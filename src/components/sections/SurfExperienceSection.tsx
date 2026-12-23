"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Check, ShieldAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SURF_SERVICES } from "@/content/surf-and-packages";
import { cn, tLoc } from "@/lib/utils";
import { ConceptBadge, SectionHeader, WaveDivider } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

export function SurfExperienceSection() {
  const t = useTranslations("surfSection");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const [activeId, setActiveId] = useState(SURF_SERVICES[0]!.id);

  const active = SURF_SERVICES.find((s) => s.id === activeId) || SURF_SERVICES[0]!;

  return (
    <section
      aria-labelledby="surf-experience-heading"
      className="relative bg-[#123F49] text-[#FAF8F3]"
    >
      <WaveDivider fill="#123F49" bg="#FAF8F3" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={<span id="surf-experience-heading">{t("headline")}</span>}
            subtitle={t("subtitle")}
            theme="dark"
          />

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/surf/lessons"
              className="border border-[#FAF8F3]/30 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              {t("lessonsCta")}
            </Link>
            <Link
              href="/surf/rentals"
              className="border border-[#FAF8F3]/30 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              {t("rentalsCta")}
            </Link>
            <Link
              href="/surf/guiding"
              className="border border-[#FAF8F3]/30 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              {t("guidingCta")}
            </Link>
          </div>
        </div>

        {/* Interactive Surf Discipline Selector */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Discipline Tabs Column */}
          <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="Surf club services">
            {SURF_SERVICES.map((service, index) => {
              const selected = service.id === active.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    "w-full border p-5 text-start transition-all",
                    selected
                      ? "border-[#E9B65C] bg-[#17252B] text-[#FAF8F3]"
                      : "border-[#FAF8F3]/15 bg-[#0D2E36]/40 text-[#F5EFE4]/80 hover:border-[#FAF8F3]/35"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#E9B65C]">0{index + 1}</span>
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#E9B65C]/90 uppercase">
                      {service.skillLevel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-medium">
                    {tLoc(service.title, locale)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5EFE4]/75">
                    {tLoc(service.summary, locale)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Discipline Showcase */}
          <div
            role="tabpanel"
            className="grid overflow-hidden border border-[#FAF8F3]/15 bg-[#17252B] lg:col-span-7 md:grid-cols-12"
          >
            <div className="relative min-h-[280px] md:col-span-6">
              <img
                src={active.image}
                alt={tLoc(active.title, locale)}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-3 start-3">
                <ConceptBadge label={tCommon("conceptImageLabel")} />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 md:col-span-6">
              <div className="space-y-4">
                <p className="eyebrow text-[#E9B65C]">{tLoc(active.sessionDuration, locale)}</p>
                <h3 className="font-editorial text-2xl font-medium text-[#FAF8F3] sm:text-3xl">
                  {tLoc(active.title, locale)}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5EFE4]/80">
                  {tLoc(active.details, locale)}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {(active.whatToExpect[locale] || active.whatToExpect.en).map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5EFE4]/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-[#FAF8F3]/12 pt-5">
                <p className="text-[11px] leading-relaxed text-[#F5EFE4]/65">
                  {tLoc(active.safetyNote, locale)}
                </p>
                <Link
                  href={active.route}
                  className="inline-flex items-center gap-2 bg-[#E9B65C] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
                >
                  <span>{tCommon("viewDetails")}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Ocean Safety Callout */}
        <div className="mt-10 flex items-start gap-3 border border-[#E9B65C]/30 bg-[#17252B]/65 p-5 text-xs leading-relaxed text-[#F5EFE4]/85 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B65C]" aria-hidden="true" />
          <p>{t("safetyReminder")}</p>
        </div>
      </div>
    </section>
  );
}
