"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import gsap from "gsap";
import { ArrowDown, PauseCircle, PlayCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { isPrelaunch } from "@/config/site";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { MagneticWrap } from "@/components/animations/Reveal";
import type { Locale } from "@/types/domain";

/**
 * Concept B — Nocturnal Celestial Hero (Midnight Blue #17252B)
 * Vertical Starlight Gold celestial axis, centered poetic Cormorant Garamond italic headline,
 * solid Starlight Gold pill CTA + underlined ghost CTA, and Taghazout coordinate telemetry rail.
 */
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
        { opacity: 0, y: 22 },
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
  const isFr = locale === "fr";

  return (
    <section
      ref={heroRef}
      aria-label="TITRIT SURF CLUB Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#17252B] text-[#FAF8F3]"
    >
      {/* Background Starry Atlantic Media Layer */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-night-atlantic.webp"
          alt="Atlantic waves beneath a star-filled Moroccan night sky in Taghazout"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center opacity-70"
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
            poster="/images/cta-night-atlantic.webp"
            aria-label="Ambient Atlantic Ocean and Taghazout coastline footage"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35 mix-blend-lighten"
          >
            <source src="/videos/hero-atlantic.webm" type="video/webm" />
            <source src="/videos/hero-atlantic.mp4" type="video/mp4" />
          </video>
        )}

        {/* Concept B Nocturnal Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#17252B]/90 via-[#17252B]/65 to-[#17252B]"
        />
      </div>

      {/* Concept B Vertical Celestial Axis Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#E9B65C]/25"
      />

      {/* Top Spacer for Fixed Centered Celestial Nav */}
      <div className="h-28 sm:h-36" aria-hidden="true" />

      {/* Centered Poetic Hero */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-center px-5 py-12 text-center sm:px-8 sm:py-16 lg:px-16"
      >
        <span className="hero-stagger eyebrow mb-6 text-[#E9B65C]">
          {t("eyebrow")}
          {prelaunch
            ? isFr
              ? " · ATLANTIQUE DE MINUIT · BIENTÔT"
              : isAr
                ? " · أطلسي منتصف الليل · قريباً"
                : " · MIDNIGHT ATLANTIC · COMING SOON"
            : ""}
        </span>

        {isAr ? (
          <h1 className="hero-stagger max-w-4xl font-display text-4xl leading-[1.12] font-bold text-[#FAF8F3] sm:text-6xl lg:text-[5rem]">
            <span className="block">{t("headlineLine1")}</span>
            <span className="mt-1 block text-[#E9B65C]">{t("headlineLine2")}</span>
          </h1>
        ) : isFr ? (
          <h1 className="hero-stagger max-w-4xl font-headline text-5xl leading-[1.02] font-medium tracking-[-0.015em] text-[#FAF8F3] italic sm:text-7xl lg:text-[5.25rem]">
            Suivez votre <span className="text-[#E9B65C]">étoile.</span>
            <br />
            Surfez votre vague.
          </h1>
        ) : (
          <h1 className="hero-stagger max-w-4xl font-headline text-5xl leading-[1.02] font-medium tracking-[-0.015em] text-[#FAF8F3] italic sm:text-7xl lg:text-[5.25rem]">
            Follow your <span className="text-[#E9B65C]">star.</span>
            <br />
            Ride your wave.
          </h1>
        )}

        <p className="hero-stagger mt-6 max-w-xl text-base leading-[1.68] text-[#FAF8F3]/90 sm:text-lg">
          {t("supporting")}{" "}
          {isFr
            ? "Là où la houle de l'océan rencontre les nuits étoilées de Taghazout."
            : isAr
              ? ""
              : "Where ocean swells meet quiet Moroccan nights under the Taghazout stars."}
        </p>

        {prelaunch && (
          <p className="hero-stagger mt-3 text-xs tracking-wide text-[#9FAEB5]">
            ✦ {t("prelaunchNote")}
          </p>
        )}

        <div className="hero-stagger mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          <MagneticWrap>
            <a
              href="#brand-story"
              className="inline-flex items-center whitespace-nowrap rounded-full bg-[#E9B65C] px-8 py-4 font-display text-[13px] font-semibold tracking-[0.14em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
            >
              {t("primaryCta")}
            </a>
          </MagneticWrap>

          <Link
            href="/packages"
            className="inline-flex items-center whitespace-nowrap border-b border-[#FAF8F3]/40 px-4 py-3 font-display text-[13px] font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
          >
            {t("secondaryCta")}
          </Link>
        </div>
      </div>

      {/* Bottom Nocturnal Coordinates & Navigation Rail */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-8 text-xs font-semibold tracking-[0.18em] text-[#9FAEB5] uppercase sm:px-8 sm:pb-10 lg:px-16">
        <span dir="ltr">30°32&apos;43&quot;N 9°42&apos;38&quot;W</span>

        <div className="flex items-center gap-5">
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
              <span>
                {paused
                  ? t("playVideo")
                  : isFr
                    ? "Ambiance"
                    : isAr
                      ? "إيقاف الفيديو"
                      : "Ambient Reel"}
              </span>
            </button>
          )}

          <a
            href="#brand-story"
            className="inline-flex items-center gap-2 whitespace-nowrap text-[#9FAEB5] transition-colors hover:text-[#E9B65C]"
          >
            <span>
              {isFr
                ? "EXPLORER LA NUIT"
                : isAr
                  ? t("scrollIndicator")
                  : "SCROLL TO NAVIGATE THE NIGHT"}
            </span>
            <ArrowDown className="h-3.5 w-3.5 text-[#E9B65C]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
