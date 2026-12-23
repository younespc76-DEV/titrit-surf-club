"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { isPrelaunch } from "@/config/site";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { TitritStar } from "@/components/ui/BrandMarks";
import { MagneticWrap } from "@/components/animations/Reveal";

export function HeroSection() {
  const t = useTranslations("hero");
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
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.15,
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

  return (
    <section
      ref={heroRef}
      aria-label="TITRIT SURF CLUB Hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#17252B] text-[#FAF8F3]"
    >
      {/* Background Media Layer */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-atlantic-surf.webp"
          alt="Golden-hour Atlantic Ocean waves peeling along Taghazout coastline in Morocco"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center"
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
            poster="/images/hero-atlantic-surf.webp"
            aria-label="Ambient Atlantic Ocean and Taghazout coastline footage"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/hero-atlantic.webm" type="video/webm" />
            <source src="/videos/hero-atlantic.mp4" type="video/mp4" />
          </video>
        )}

        {/* Editorial Atmospheric Gradient Scrim — preserves natural warmth while guaranteeing AAA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17252B]/90 via-[#17252B]/40 to-[#17252B]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17252B]/65 via-transparent to-transparent rtl:bg-gradient-to-l"
        />
      </div>

      {/* Main Content */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      >
        <div className="max-w-4xl space-y-6">
          <div className="hero-stagger inline-flex items-center gap-3 border border-[#E9B65C]/40 bg-[#17252B]/55 px-4 py-1.5 backdrop-blur-xs">
            <TitritStar className="h-3.5 w-3.5" />
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#E9B65C] uppercase">
              {t("eyebrow")}
            </span>
          </div>

          <h1 className="hero-stagger font-editorial text-[2.85rem] leading-[1.06] font-medium tracking-[-0.025em] text-[#FAF8F3] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            <span className="block">{t("headlineLine1")}</span>
            <span className="block text-[#E9B65C] italic rtl:not-italic">{t("headlineLine2")}</span>
          </h1>

          <p className="hero-stagger max-w-xl text-lg leading-relaxed text-[#F5EFE4]/90 sm:text-xl">
            {t("supporting")}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <MagneticWrap>
              <a
                href="#brand-story"
                className="inline-flex items-center gap-2.5 bg-[#E9B65C] px-7 py-4 text-xs font-bold tracking-[0.18em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
              >
                <span>{t("primaryCta")}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <Link
              href="/packages"
              className="inline-flex items-center gap-2.5 border border-[#FAF8F3]/45 bg-[#17252B]/35 px-7 py-4 text-xs font-semibold tracking-[0.18em] text-[#FAF8F3] uppercase backdrop-blur-xs transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              <span>{t("secondaryCta")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {prelaunch && (
            <p className="hero-stagger pt-2 text-xs tracking-wide text-[#F5EFE4]/75">
              ✦ {t("prelaunchNote")}
            </p>
          )}
        </div>

        {/* Bottom Utility Row: Scroll Cue & Video Pause Control */}
        <div className="mt-12 flex items-center justify-between border-t border-[#FAF8F3]/18 pt-6">
          <a
            href="#brand-story"
            className="group inline-flex items-center gap-3 text-xs tracking-[0.22em] text-[#F5EFE4]/80 uppercase hover:text-[#E9B65C]"
          >
            <span className="h-px w-10 bg-[#E9B65C] transition-all duration-500 group-hover:w-16" />
            <span>{t("scrollIndicator")}</span>
          </a>

          {showVideo && (
            <button
              type="button"
              onClick={toggleVideo}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 border border-[#FAF8F3]/30 bg-[#17252B]/60 px-3.5 py-2 text-[11px] font-medium tracking-wider text-[#FAF8F3] uppercase backdrop-blur-xs transition-colors hover:border-[#E9B65C] hover:text-[#E9B65C]"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{paused ? t("playVideo") : t("pauseVideo")}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
