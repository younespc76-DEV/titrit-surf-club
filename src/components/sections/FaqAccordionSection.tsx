"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FAQ_ENTRIES } from "@/content/journal-and-faq";
import { cn, tLoc } from "@/lib/utils";
import type { Locale } from "@/types/domain";

/**
 * Concept A — Section 09 / GOOD TO KNOW (Off White #FAF8F3)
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
      className="border-t border-[#CBC6BC] bg-[#FAF8F3] py-24 text-[#17252B] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-5xl">
          {!hideHeader && (
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="eyebrow mb-3 block text-[#974722]">09 / {t("eyebrow")}</span>
                <h2
                  id="faq-section-heading"
                  className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#17252B] uppercase sm:text-5xl"
                >
                  {locale === "ar" ? (
                    t("headline")
                  ) : (
                    <>
                      QUESTIONS, ANSWERED{" "}
                      <span className="font-headline font-medium lowercase italic text-[#123F49]">
                        honestly.
                      </span>
                    </>
                  )}
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#49473F]">
                  {t("subtitle")}
                </p>
              </div>

              {limit && (
                <Link
                  href="/faq"
                  className="inline-flex shrink-0 items-center gap-2 border-b-2 border-[#123F49] pb-1 font-display text-[13px] font-semibold tracking-[0.14em] text-[#123F49] uppercase hover:border-[#974722] hover:text-[#974722]"
                >
                  <span>{t("viewAll")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}

          <div className="divide-y divide-[#CBC6BC] border-y border-[#CBC6BC]">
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
                      className="flex w-full items-center justify-between gap-6 py-6 text-start transition-colors hover:text-[#123F49]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="hidden font-headline text-2xl italic text-[#974722] sm:inline rtl:not-italic">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-lg font-semibold text-[#17252B] sm:text-xl">
                          {tLoc(item.question, locale)}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors",
                          isOpen
                            ? "border-[#123F49] bg-[#123F49] text-[#FAF8F3]"
                            : "border-[#CBC6BC] text-[#17252B]"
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
                      <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-[#49473F] sm:ps-10">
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
