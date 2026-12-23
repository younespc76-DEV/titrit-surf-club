import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TitritStar } from "@/components/ui/BrandMarks";

export default function LocaleNotFound() {
  const t = useTranslations("errors");
  const tCommon = useTranslations("common");

  return (
    <section className="flex min-h-[82vh] items-center justify-center bg-[#17252B] px-6 py-32 text-center text-[#FAF8F3]">
      <div className="max-w-xl space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#E9B65C]/40">
          <TitritStar className="h-8 w-8" />
        </div>
        <p className="eyebrow text-[#E9B65C]">404 · ⵜⵉⵜⵔⵉⵜ</p>
        <h1 className="font-editorial text-4xl font-medium sm:text-5xl">{t("notFoundTitle")}</h1>
        <p className="text-base leading-relaxed text-[#F5EFE4]/75">{t("notFoundBody")}</p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#E9B65C] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
          >
            {tCommon("backToHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
