"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { Reveal } from "@/components/animations/Reveal";
import { ConceptBadge, TitritStar } from "@/components/ui/BrandMarks";

gsap.registerPlugin(ScrollTrigger);

export function BrandIntroSection() {
  const t = useTranslations("intro");
  const tCommon = useTranslations("common");
  const starOrbitRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (reducedMotion || !starOrbitRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(starOrbitRef.current, {
        rotation: 90,
        y: 36,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="brand-story"
      ref={sectionRef}
      aria-labelledby="brand-intro-heading"
      className="titrit-grain relative overflow-hidden bg-[#F5EFE4] py-24 sm:py-32"
    >
      {/* Subtle animated guiding star following scroll rhythm */}
      <div
        ref={starOrbitRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 end-8 opacity-20 sm:end-16"
      >
        <TitritStar className="h-24 w-24 sm:h-36 sm:w-36" color="#C66B43" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal>
              <div className="eyebrow inline-flex items-center gap-2.5 text-[#A44F2C]">
                <TitritStar className="h-3.5 w-3.5" color="#C66B43" />
                <span>{t("eyebrow")}</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                id="brand-intro-heading"
                className="font-editorial text-4xl leading-[1.06] font-medium tracking-[-0.02em] text-[#17252B] sm:text-5xl lg:text-[3.75rem]"
              >
                <span className="block">{t("headlineLine1")}</span>
                <span className="block text-[#123F49] italic rtl:not-italic">{t("headlineLine2")}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="inline-flex items-center gap-3 border-s-2 border-[#C66B43] bg-[#FAF8F3] px-5 py-3">
                <span className="font-tifinagh text-xl text-[#123F49]">ⵜⵉⵜⵔⵉⵜ</span>
                <span className="text-xs font-semibold tracking-[0.14em] text-[#17252B] uppercase">
                  {t("meaningBadge")}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="max-w-xl space-y-5 text-base leading-[1.78] text-[#17252B]/85 sm:text-lg">
                <p className="font-medium text-[#17252B]">{t("lead")}</p>
                <p className="text-[#46575E]">{t("body")}</p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 border-b border-[#123F49] pb-1.5 text-xs font-bold tracking-[0.18em] text-[#123F49] uppercase transition-colors hover:border-[#C66B43] hover:text-[#A44F2C]"
              >
                <span>{t("cta")}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          {/* Overlapping Editorial Photography Composition */}
          <div className="relative lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative mx-auto max-w-lg lg:ms-auto lg:me-0">
                <div className="editorial-image-wrap aspect-[3/4] w-[86%] border border-[#17252B]/10">
                  <img
                    src="/images/brand-amazigh-coast.webp"
                    alt="Handwoven Moroccan Amazigh wool textile beside a classic cream surfboard on a sunlit tadelakt wall"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 start-3">
                    <ConceptBadge label={tCommon("conceptImageLabel")} />
                  </div>
                </div>

                {/* Secondary overlapping real Moroccan hospitality visual */}
                <div className="editorial-image-wrap -mt-28 ms-auto w-[54%] border-4 border-[#F5EFE4] shadow-sm sm:-mt-36">
                  <div className="aspect-[4/3]">
                    <img
                      src="/images/lifestyle-tea-culture.webp"
                      alt="Traditional Moroccan mint tea being poured into delicate tea glasses"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Three Editorial Pillars */}
        <div className="mt-20 grid gap-8 border-t border-[#17252B]/12 pt-12 md:grid-cols-3">
          {[
            { num: "01", title: t("pillar1Title"), desc: t("pillar1Desc") },
            { num: "02", title: t("pillar2Title"), desc: t("pillar2Desc") },
            { num: "03", title: t("pillar3Title"), desc: t("pillar3Desc") },
          ].map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.08}>
              <div className="space-y-3">
                <span className="font-mono text-xs tracking-widest text-[#A44F2C]">{item.num}</span>
                <h3 className="font-editorial text-2xl font-medium text-[#17252B]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#46575E]">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
