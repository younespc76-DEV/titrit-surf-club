"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TitritStar } from "@/components/ui/BrandMarks";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");
  const tCommon = useTranslations("common");

  useEffect(() => {
    console.error("TITRIT route error boundary:", error);
  }, [error]);

  return (
    <section className="flex min-h-[82vh] items-center justify-center bg-[#17252B] px-6 py-32 text-center text-[#FAF8F3]">
      <div className="max-w-lg space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#E9B65C]/40">
          <TitritStar className="h-7 w-7" color="#E9B65C" />
        </div>
        <h1 className="font-display text-3xl font-bold uppercase sm:text-4xl">
          {t("serverErrorTitle")}
        </h1>
        <p className="text-sm leading-relaxed text-[#9FAEB5] sm:text-base">
          {t("serverErrorBody")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-[#E9B65C] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
          >
            {t("tryAgain")}
          </button>
          <Link
            href="/"
            className="rounded-full border border-[#FAF8F3]/25 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF8F3] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
          >
            {tCommon("backToHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
