"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FAQ_ENTRIES } from "@/content/journal-and-faq";
import { cn, tLoc } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

export function FaqAccordionSection({
  limit,
  hideHeader = false,
}: {
  limit?: number;
  hideHeader?: boolean;
}) {
  const t = useTranslations("faqSection");
  const locale = useLocale() as Locale;
  const items = limit ? FAQ_ENTRIES.slice(0, limit) : FAQ_ENTRIES;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="bg-[#F5EFE4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("eyebrow")}
              title={<span id="faq-section-heading">{t("headline")}</span>}
              subtitle={t("subtitle")}
            />

            {limit && (
              <Link
                href="/faq"
                className="inline-flex shrink-0 items-center gap-2 border border-[#123F49] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
              >
                <span>{t("viewAll")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}

        <div className="divide-y divide-[#17252B]/14 border-y border-[#17252B]/14">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start transition-colors hover:text-[#123F49]"
                  >
                    <span className="font-editorial text-xl font-medium text-[#17252B] sm:text-2xl">
                      {tLoc(item.question, locale)}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors",
                        isOpen
                          ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                          : "border-[#17252B]/20 text-[#17252B]"
                      )}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-6 text-sm leading-relaxed text-[#46575E] sm:text-base">
                      {tLoc(item.answer, locale)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
