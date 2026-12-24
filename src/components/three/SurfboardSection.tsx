"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/domain";

const LazySurfboardCanvas = dynamic(() => import("./SurfboardCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <img
        src="/images/surfboard-static.webp"
        alt="TITRIT SURF CLUB custom 7'2 surfboard nocturnal studio preview"
        width={760}
        height={1080}
        className="h-full max-h-[460px] w-auto object-contain"
      />
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  override render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/**
 * Concept B — Section 04 / SIGNATURE OBJECT · 3D READY (Midnight Blue #17252B)
 * Nocturnal architectural 3-column stage with interactive 3D GLB surfboard + Starlight Gold controls.
 */
export function SurfboardSection() {
  const t = useTranslations("surfboard3d");
  const locale = useLocale() as Locale;
  const { reducedMotion, lowPerformance, webglSupported, hydrated } = useMotionPreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [forceStatic, setForceStatic] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tiltDeg, setTiltDeg] = useState<number>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(el);

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const showInteractive3D =
    hydrated &&
    inView &&
    webglSupported &&
    !reducedMotion &&
    !lowPerformance &&
    !forceStatic &&
    !webglFailed;

  const staticFallback = (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div
        className="transition-transform duration-700"
        style={{ transform: `rotate(${tiltDeg}deg)` }}
      >
        <img
          src="/images/surfboard-static.webp"
          alt="TITRIT SURF CLUB custom 7'2 cream, Atlantic blue, and terracotta concept surfboard"
          width={760}
          height={1080}
          className="h-[420px] w-auto object-contain sm:h-[480px]"
          loading="lazy"
        />
      </div>
      <p className="mt-2 text-center text-[11px] text-[#9FAEB5]">{t("fallbackNote")}</p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="surfboard-3d-heading"
      className="relative overflow-hidden border-t border-[#FAF8F3]/10 bg-[#17252B] py-24 text-[#FAF8F3] sm:py-32"
    >
      {/* Subtle Nocturnal Radial Atlantic Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,63,73,0.42)_0%,transparent_64%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Header + Starlight Gold Angle Controls */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow mb-3 block text-[#E9B65C]">04 / {t("eyebrow")}</span>
            <h2
              id="surfboard-3d-heading"
              className="font-display text-3xl leading-[1.04] font-bold tracking-[-0.02em] text-[#FAF8F3] uppercase sm:text-5xl"
            >
              {locale === "ar" ? (
                t("headline")
              ) : (
                <>
                  CRAFTED FOR{" "}
                  <span className="font-headline font-medium lowercase italic text-[#E9B65C]">
                    atlantic
                  </span>{" "}
                  LINES.
                </>
              )}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Surfboard rotation preview"
          >
            {[
              { label: "Tilt Left", deg: -14 },
              { label: "Center", deg: 0 },
              { label: "Tilt Right", deg: 14 },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => setTiltDeg(btn.deg)}
                aria-pressed={tiltDeg === btn.deg}
                className={cn(
                  "px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                  tiltDeg === btn.deg
                    ? "bg-[#E9B65C] text-[#17252B]"
                    : "border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#E9B65C] hover:text-[#E9B65C]"
                )}
              >
                {btn.label}
              </button>
            ))}

            {hydrated && webglSupported && !reducedMotion && !lowPerformance && (
              <button
                type="button"
                onClick={() => setForceStatic((v) => !v)}
                className="ms-2 text-xs font-semibold tracking-wider text-[#9FAEB5] underline underline-offset-4 hover:text-[#E9B65C]"
              >
                {t("toggleStatic")}
              </button>
            )}
          </div>
        </div>

        {/* Symmetrical 3-Column Nocturnal Stage */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Callouts */}
          <div className="flex flex-col gap-10 lg:col-span-4">
            <div className="border-s-2 border-[#E9B65C] ps-6">
              <span className="eyebrow block text-[#E9B65C]">01 · SHAPE</span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF8F3]">
                {t("specLength")}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#9FAEB5]">
                Mid-length outline sculpted for long right-hand Atlantic walls from Panorama Beach
                to Imsouane Bay.
              </p>
            </div>

            <div className="border-s-2 border-[#C66B43] ps-6">
              <span className="eyebrow block text-[#F69166]">02 · FEEL</span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF8F3]">
                {t("specFinish")}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#9FAEB5]">
                Cream resin finish, Atlantic Blue nose dip, and twin Terracotta stripes built for
                effortless glide.
              </p>
            </div>
          </div>

          {/* Center Interactive 3D Surfboard Stage */}
          <div className="lg:col-span-4">
            <div className="relative flex h-[470px] w-full flex-col items-center justify-center sm:h-[520px]">
              {showInteractive3D ? (
                <WebGLErrorBoundary fallback={staticFallback}>
                  <LazySurfboardCanvas
                    scrollProgress={scrollProgress}
                    tiltDeg={tiltDeg}
                    onError={() => setWebglFailed(true)}
                  />
                </WebGLErrorBoundary>
              ) : (
                staticFallback
              )}
              {showInteractive3D && (
                <span className="pointer-events-none mt-1 text-[11px] font-semibold tracking-[0.16em] text-[#9FAEB5] uppercase">
                  {t("hint")}
                </span>
              )}
            </div>
          </div>

          {/* Right Callouts */}
          <div className="flex flex-col gap-10 lg:col-span-4">
            <div className="border-s-2 border-[#FAF8F3]/40 ps-6">
              <span className="eyebrow block text-[#E9B65C]">03 · HERITAGE</span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF8F3]">
                {t("specIdentity")}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#9FAEB5]">
                {t("description")}
              </p>
            </div>

            <div className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
              <span className="eyebrow block text-[#E9B65C]">CUSTOM QUIVER CONCEPT</span>
              <p className="mt-2 text-[15px] leading-relaxed text-[#FAF8F3]/90">
                Planned to join our Taghazout board rack once TITRIT SURF CLUB opens its doors.
              </p>
              <Link
                href="/surf/rentals"
                className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.16em] text-[#E9B65C] uppercase hover:text-[#FAF8F3]"
              >
                <span>Explore Future Quiver</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
