"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FAQ_ENTRIES } from "@/content/journal-and-faq";
import { cn, tLoc } from "@/lib/utils";
import type { Locale } from "@/types/domain";

/**
 * Concept B — Section 09 / GOOD TO KNOW (Midnight Blue #17252B)
 */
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
      className="border-t border-[#FAF8F3]/10 bg-[#17252B] py-24 text-[#FAF8F3] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-5xl">
          {!hideHeader && (
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="eyebrow mb-3 block text-[#E9B65C]">09 / {t("eyebrow")}</span>
                <h2
                  id="faq-section-heading"
                  className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#FAF8F3] uppercase sm:text-5xl"
                >
                  {locale === "ar" ? (
                    t("headline")
                  ) : (
                    <>
                      QUESTIONS, ANSWERED{" "}
                      <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                        honestly.
                      </span>
                    </>
                  )}
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#9FAEB5]">
                  {t("subtitle")}
                </p>
              </div>

              {limit && (
                <Link
                  href="/faq"
                  className="inline-flex shrink-0 items-center gap-2 border-b border-[#E9B65C] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#E9B65C] uppercase hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
                >
                  <span>{t("viewAll")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}

          <div className="divide-y divide-[#FAF8F3]/15 border-y border-[#FAF8F3]/15">
            {items.map((item, idx) => {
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
                      className="flex w-full items-center justify-between gap-6 py-6 text-start transition-colors hover:text-[#E9B65C]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="hidden font-headline text-2xl italic text-[#E9B65C] sm:inline rtl:not-italic">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-lg font-semibold text-[#FAF8F3] sm:text-xl">
                          {tLoc(item.question, locale)}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors",
                          isOpen
                            ? "border-[#E9B65C] bg-[#E9B65C] text-[#17252B]"
                            : "border-[#FAF8F3]/25 text-[#FAF8F3]"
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
                      <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-[#BAC9D1] sm:ps-10">
                        {tLoc(item.answer, locale)}
                      </p>
                    </div>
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
