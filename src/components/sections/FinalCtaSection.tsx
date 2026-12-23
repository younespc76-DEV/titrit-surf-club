import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { isPrelaunch } from "@/config/site";
import { TitritStar } from "@/components/ui/BrandMarks";
import { MagneticWrap } from "@/components/animations/Reveal";

/**
 * Section 14: Sunset-to-Night Cinematic Final CTA
 */
export function FinalCtaSection() {
  const t = useTranslations("finalCta");
  const prelaunch = isPrelaunch();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#17252B] py-28 text-center text-[#FAF8F3] sm:py-36"
    >
      {/* Sunset-to-Midnight Atlantic backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-night-atlantic.webp"
          alt="Taghazout Atlantic horizon transitioning from terracotta dusk into a starry midnight-blue sky"
          className="h-full w-full object-cover object-center opacity-85"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#C66B43]/22 via-[#17252B]/60 to-[#17252B]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl space-y-7 px-4 sm:px-6">
        <div className="mx-auto inline-flex items-center gap-2.5 border border-[#E9B65C]/40 bg-[#17252B]/55 px-4 py-1.5 backdrop-blur-xs">
          <TitritStar className="h-3.5 w-3.5" />
          <span className="eyebrow text-[#E9B65C]">{t("eyebrow")}</span>
        </div>

        <h2
          id="final-cta-heading"
          className="font-editorial text-4xl leading-[1.06] font-medium tracking-[-0.02em] sm:text-6xl"
        >
          {t("headline")}
        </h2>

        <p className="mx-auto max-w-xl text-base leading-relaxed text-[#F5EFE4]/85 sm:text-lg">
          {prelaunch ? t("subtitlePrelaunch") : t("subtitleLive")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <MagneticWrap>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2.5 bg-[#E9B65C] px-8 py-4 text-xs font-bold tracking-[0.18em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
            >
              <span>{prelaunch ? t("ctaPrelaunch") : t("ctaLive")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </MagneticWrap>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-[#FAF8F3]/40 bg-[#17252B]/40 px-7 py-4 text-xs font-semibold tracking-[0.18em] text-[#FAF8F3] uppercase backdrop-blur-xs transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
          >
            <span>{t("secondaryCta")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
