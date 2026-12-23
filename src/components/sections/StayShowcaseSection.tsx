import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, BedDouble, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ACCOMMODATIONS } from "@/content/accommodations";
import { tLoc } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { ConceptBadge, SectionHeader } from "@/components/ui/BrandMarks";

export function StayShowcaseSection() {
  const t = useTranslations("staySection");
  const tCommon = useTranslations("common");
  const locale = useLocale();

  return (
    <section
      aria-labelledby="stay-showcase-heading"
      className="bg-[#FAF8F3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#17252B]/12 pb-12 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={<span id="stay-showcase-heading">{t("headline")}</span>}
            subtitle={t("subtitle")}
          />
          <Link
            href="/stay"
            className="inline-flex shrink-0 items-center gap-2 border border-[#123F49] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#123F49] uppercase transition-colors hover:bg-[#123F49] hover:text-[#FAF8F3]"
          >
            <span>{t("viewAll")}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Concept transparency strip */}
        <p className="mt-6 text-xs font-medium tracking-wide text-[#A44F2C]">
          ✦ {t("conceptDisclaimer")}
        </p>

        {/* Alternating Asymmetric Editorial Spreads */}
        <div className="mt-14 space-y-20 sm:space-y-28">
          {ACCOMMODATIONS.map((room, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={room.slug}>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  {/* Large Editorial Image */}
                  <div
                    className={
                      reversed ? "lg:order-2 lg:col-span-7" : "lg:order-1 lg:col-span-7"
                    }
                  >
                    <Link
                      href={`/stay/${room.slug}`}
                      className="editorial-image-wrap group block aspect-[4/3] w-full border border-[#17252B]/10 sm:aspect-[16/10]"
                    >
                      <img
                        src={room.heroImage}
                        alt={tLoc(room.gallery[0]?.alt || room.name, locale)}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-4 start-4">
                        <ConceptBadge label={tCommon("conceptImageLabel")} />
                      </div>
                      <span className="absolute bottom-4 end-4 bg-[#FAF8F3]/92 px-3 py-1 font-mono text-xs font-semibold text-[#17252B]">
                        0{idx + 1} / 0{ACCOMMODATIONS.length}
                      </span>
                    </Link>
                  </div>

                  {/* Editorial Details */}
                  <div
                    className={
                      reversed
                        ? "space-y-5 lg:order-1 lg:col-span-5"
                        : "space-y-5 lg:order-2 lg:col-span-5"
                    }
                  >
                    <p className="eyebrow text-[#A44F2C]">{tLoc(room.guestCapacityLabel, locale)}</p>
                    <h3 className="font-editorial text-3xl font-medium text-[#17252B] sm:text-4xl">
                      <Link
                        href={`/stay/${room.slug}`}
                        className="transition-colors hover:text-[#123F49]"
                      >
                        {tLoc(room.name, locale)}
                      </Link>
                    </h3>
                    <p className="text-base leading-relaxed text-[#46575E]">
                      {tLoc(room.description, locale)}
                    </p>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 border-y border-[#17252B]/10 py-4 text-xs text-[#17252B]/80">
                      <span className="inline-flex items-center gap-2">
                        <BedDouble className="h-4 w-4 text-[#C66B43]" aria-hidden="true" />
                        <span>{tLoc(room.bedConfig, locale)}</span>
                      </span>
                      {room.maxGuests > 0 && (
                        <span className="inline-flex items-center gap-2">
                          <Users className="h-4 w-4 text-[#123F49]" aria-hidden="true" />
                          <span>Max {room.maxGuests}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs font-semibold tracking-wider text-[#123F49] uppercase">
                        {tCommon("pricingTba")}
                      </span>
                      <Link
                        href={`/stay/${room.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase underline-offset-4 hover:text-[#A44F2C] hover:underline"
                      >
                        <span>{tCommon("viewDetails")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
