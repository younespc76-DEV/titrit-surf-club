"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Coffee, MoonStar, Sunrise } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { ConceptBadge } from "@/components/ui/BrandMarks";
import type { Locale } from "@/types/domain";

const TIMELINE_CHAPTERS = [
  {
    id: "dawn",
    icon: Sunrise,
    time: { en: "06:30 · FIRST LIGHT", fr: "06:30 · PREMIÈRE LUEUR", ar: "06:30 · أول الفجر" },
    title: {
      en: "Atlantic Dawn Patrol",
      fr: "Session de l'Aube Atlantique",
      ar: "جلسة فجر الأطلسي",
    },
    desc: {
      en: "Glassy morning lines before the village wakes, guided by local Amazigh ocean rhythm.",
      fr: "Des vagues matinales lisses avant le réveil du village, au rythme de l'océan amazigh.",
      ar: "خطوط أمواج صباحية صافية قبل استيقاظ القرية على إيقاع الساحل الأمازيغي.",
    },
    image: "/images/hero-atlantic-surf.webp",
    alt: "Golden dawn Atlantic surf lines along Taghazout coastline",
    isConcept: false,
  },
  {
    id: "dusk",
    icon: Coffee,
    time: { en: "18:45 · ROOFTOP DUSK", fr: "18:45 · CRÉPUSCULE SUR LE TOIT", ar: "18:45 · غروب السطح" },
    title: { en: "Terracotta Sunset", fr: "Coucher de Soleil Terre Cuite", ar: "غروب الطين الدافئ" },
    desc: {
      en: "Fresh Moroccan mint tea, salt-tired shoulders, and golden horizons shared with new friends.",
      fr: "Thé à la menthe fraîche, épaules salées et horizons dorés partagés entre voyageurs.",
      ar: "شاي مغربي بالنعناع الطازج وهدوء ما بعد البحر وأفق ذهبي مع مسافرين من كل مكان.",
    },
    image: "/images/lifestyle-tea-culture.webp",
    alt: "Moroccan mint tea poured on a warm coastal terrace at dusk",
    isConcept: false,
  },
  {
    id: "starlight",
    icon: MoonStar,
    time: { en: "23:00 · STARLIGHT", fr: "23:00 · SOUS LES ÉTOILES", ar: "23:00 · تحت النجوم" },
    title: { en: "Sleep by the Swell", fr: "Dormir au Rythme de la Houle", ar: "هدوء الليل بجوار الموج" },
    desc: {
      en: "Minimalist lime-plaster suites and cedar dorms tuned to the quiet rhythm of the tide.",
      fr: "Suites minimalistes en tadelakt et dortoirs en cèdre accordés au calme de la marée.",
      ar: "أجنحة هادئة بالتادلاكت وغرف بخشب الأرز على إيقاع المد والجزر.",
    },
    image: "/images/stay-private-double-concept.webp",
    alt: "Illustrative concept of a calm lime-plaster coastal suite for TITRIT SURF CLUB",
    isConcept: true,
  },
];

/**
 * Concept B — Section 01 / FROM DAWN TO MIDNIGHT (Midnight Blue #17252B)
 * Constellation Storytelling Timeline with 3-column 06:30 / 18:45 / 23:00 rhythm.
 */
export function BrandIntroSection() {
  const t = useTranslations("intro");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <section
      id="brand-story"
      aria-labelledby="brand-intro-heading"
      className="border-t border-[#FAF8F3]/10 bg-[#17252B] py-24 text-[#FAF8F3] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Concept B Header Split */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#E9B65C]">
              01 /{" "}
              {locale === "fr"
                ? "DE L'AUBE À MINUIT"
                : locale === "ar"
                  ? "من الفجر إلى منتصف الليل"
                  : "FROM DAWN TO MIDNIGHT"}
            </span>
            <h2
              id="brand-intro-heading"
              className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#FAF8F3] uppercase sm:text-6xl lg:text-[4.5rem]"
            >
              <span className="block">{t("headlineLine1")}</span>
              <span className="mt-1 block font-headline font-medium lowercase italic text-[#E9B65C] rtl:not-italic">
                {t("headlineLine2")}
              </span>
            </h2>
          </div>

          <div className="max-w-md space-y-5">
            <p className="text-base leading-[1.7] text-[#9FAEB5] sm:text-lg">{t("lead")}</p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-4">
              <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase">
                <span className="font-tifinagh font-normal text-[#E9B65C]">ⵜⵉⵜⵔⵉⵜ</span> ·{" "}
                {t("meaningBadge")}
              </span>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-[#E9B65C] pb-0.5 font-display text-xs font-semibold tracking-[0.16em] text-[#E9B65C] uppercase transition-colors hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
              >
                <span>{t("cta")}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Concept B 3-Column Dawn-to-Midnight Timeline */}
        <div className="grid gap-10 border-t border-[#FAF8F3]/15 pt-12 md:grid-cols-3 lg:gap-12">
          {TIMELINE_CHAPTERS.map((chapter, idx) => {
            const Icon = chapter.icon;
            return (
              <Reveal key={chapter.id} delay={idx * 0.08}>
                <article className="group flex flex-col">
                  <div className="mb-4 flex items-center gap-2.5 text-[#E9B65C]">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="eyebrow text-[#E9B65C]">{chapter.time[locale]}</span>
                  </div>

                  <div className="editorial-image-wrap relative mb-6 h-72 w-full border border-[#FAF8F3]/10">
                    <img
                      src={chapter.image}
                      alt={chapter.alt}
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    {chapter.isConcept && (
                      <div className="absolute top-3 start-3">
                        <ConceptBadge label={tCommon("conceptImageLabel")} />
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#FAF8F3] uppercase">
                    {chapter.title[locale]}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#9FAEB5]">
                    {chapter.desc[locale]}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
