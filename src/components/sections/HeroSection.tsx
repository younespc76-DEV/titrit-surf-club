"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import gsap from "gsap";
import { ArrowDown, PauseCircle, PlayCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { isPrelaunch } from "@/config/site";
import { assetUrl } from "@/lib/assets";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { TitritStar } from "@/components/ui/BrandMarks";
import { MagneticWrap } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

export function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;
  const { reducedMotion, lowPerformance, hydrated } = useMotionPreferences();
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  const prelaunch = isPrelaunch();

  useEffect(() => {
    if (!hydrated || reducedMotion || lowPerformance) return;
    if (window.innerWidth < 768) return;
    const timer = window.setTimeout(() => setVideoReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, [hydrated, reducedMotion, lowPerformance]);

  const showVideo = videoReady && !reducedMotion && !lowPerformance;

  useEffect(() => {
    if (reducedMotion || !headlineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  const isAr = locale === "ar";

  return (
    <section
      ref={heroRef}
      aria-label="TITRIT SURF CLUB Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#17252B] text-[#FAF8F3]"
    >
      {/* Background Media Layer */}
      <div className="absolute inset-0">
        <img
          src={assetUrl("/images/hero-atlantic-surf.webp")}
          alt="Golden-hour Atlantic Ocean waves peeling along Taghazout coastline in Morocco"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center opacity-85"
          fetchPriority="high"
        />
        {showVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={assetUrl("/images/hero-atlantic-surf.webp")}
            aria-label="Ambient Atlantic Ocean and Taghazout coastline footage"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          >
            <source src={assetUrl("/videos/hero-atlantic.webm")} type="video/webm" />
            <source src={assetUrl("/videos/hero-atlantic.mp4")} type="video/mp4" />
          </video>
        )}

        {/* Concept A Atmospheric Vertical Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17252B]/85 via-[#17252B]/45 to-[#17252B]/95"
        />
      </div>

      {/* Concept A Large Subtle Four-Point Star Watermark */}
      <TitritStar
        className="pointer-events-none absolute end-6 top-24 h-44 w-44 text-[#E9B65C] opacity-20 sm:end-12 sm:h-64 sm:w-64"
        color="#E9B65C"
      />

      {/* Concept A Editorial Centerpiece */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-16"
      >
        {/* Top Telemetry Strip */}
        <div className="hero-stagger mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E9B65C]" aria-hidden="true" />
            <span className="eyebrow text-[#FAF8F3]">
              30.5463° N · {t("eyebrow")} {prelaunch ? "· COMING SOON" : ""}
            </span>
          </div>
          <span className="eyebrow hidden text-[#FAF8F3]/85 md:inline">
            ATLANTIC COAST · SOUSS-MASSA
          </span>
        </div>

        {/* Monumental Concept A Mixed Space Grotesk + Cormorant Garamond Italic Headline */}
        {isAr ? (
          <h1 className="hero-stagger max-w-6xl font-display text-5xl leading-[1.1] font-bold text-[#FAF8F3] sm:text-7xl lg:text-[5.75rem]">
            <span className="block">{t("headlineLine1")}</span>
            <span className="block text-[#E9B65C]">{t("headlineLine2")}</span>
          </h1>
        ) : (
          <h1 className="hero-stagger max-w-6xl font-display text-[2.75rem] leading-[0.94] font-bold tracking-[-0.03em] text-[#FAF8F3] uppercase sm:text-7xl lg:text-[6.25rem] xl:text-[7rem]">
            FOLLOW YOUR{" "}
            <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
              star.
            </span>
            <br />
            RIDE YOUR{" "}
            <span className="font-headline font-medium lowercase italic text-[#FAF8F3]">
              wave.
            </span>
          </h1>
        )}

        {/* Concept A 12-Column Architectural Bottom Rail */}
        <div className="hero-stagger mt-10 grid items-end gap-6 border-t border-[#FAF8F3]/20 pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <p className="font-headline text-2xl italic leading-snug text-[#FAF8F3] sm:text-3xl rtl:not-italic">
              {t("supporting")}
            </p>
            {prelaunch && (
              <p className="mt-2 text-xs tracking-wide text-[#9FAEB5]">
                ✦ {t("prelaunchNote")}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:flex-nowrap">
            <MagneticWrap>
              <a
                href="#brand-story"
                className="inline-flex items-center whitespace-nowrap rounded-full bg-[#974722] px-6 py-3.5 font-display text-[13px] font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase transition-colors hover:bg-[#E9B65C] hover:text-[#17252B]"
              >
                {t("primaryCta")}
              </a>
            </MagneticWrap>

            <Link
              href="/packages"
              className="inline-flex items-center whitespace-nowrap rounded-full border border-[#FAF8F3] px-6 py-3.5 font-display text-[13px] font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase transition-colors hover:bg-[#FAF8F3] hover:text-[#17252B]"
            >
              {t("secondaryCta")}
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
            {showVideo && (
              <button
                type="button"
                onClick={toggleVideo}
                aria-pressed={paused}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.16em] text-[#FAF8F3] uppercase transition-colors hover:text-[#E9B65C]"
              >
                {paused ? (
                  <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <PauseCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{paused ? t("playVideo") : "Ambient Reel"}</span>
              </button>
            )}

            <a
              href="#brand-story"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.18em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
