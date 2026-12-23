"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { RotateCcw, Sparkles } from "lucide-react";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { SectionHeader, TitritStar } from "@/components/ui/BrandMarks";
import { Link } from "@/i18n/navigation";

const LazySurfboardCanvas = dynamic(() => import("./SurfboardCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <img
        src="/images/surfboard-static.webp"
        alt="TITRIT SURF CLUB custom 7'2 surfboard studio preview"
        className="h-full max-h-[520px] w-auto object-contain opacity-90"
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

export function SurfboardSection() {
  const t = useTranslations("surfboard3d");
  const { reducedMotion, lowPerformance, webglSupported, hydrated } = useMotionPreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [forceStatic, setForceStatic] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
        }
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
    hydrated && inView && webglSupported && !reducedMotion && !lowPerformance && !forceStatic && !webglFailed;

  const staticFallback = (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-4">
      <img
        src="/images/surfboard-static.webp"
        alt="TITRIT SURF CLUB custom 7'2 cream, Atlantic blue, and terracotta concept surfboard"
        className="h-full max-h-[500px] w-auto object-contain"
        loading="lazy"
      />
      <p className="mt-2 text-center text-xs text-[#F5EFE4]/65">{t("fallbackNote")}</p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="surfboard-3d-heading"
      className="relative overflow-hidden bg-[#17252B] py-20 text-[#FAF8F3] sm:py-28"
    >
      {/* Subtle radial Atlantic ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_50%,rgba(18,63,73,0.68),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Narrative */}
        <div className="space-y-8 lg:col-span-5">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={<span id="surfboard-3d-heading">{t("headline")}</span>}
            subtitle={t("description")}
            theme="dark"
          />

          <dl className="grid gap-4 border-y border-[#FAF8F3]/12 py-6 sm:grid-cols-1">
            {[
              { k: "01", v: t("specLength") },
              { k: "02", v: t("specFinish") },
              { k: "03", v: t("specIdentity") },
            ].map((spec) => (
              <div key={spec.k} className="flex items-center gap-4">
                <dt className="font-mono text-xs text-[#E9B65C]">{spec.k}</dt>
                <dd className="flex items-center gap-4 text-sm font-medium text-[#F5EFE4]/90">
                  <span className="h-px w-6 bg-[#E9B65C]/40" aria-hidden="true" />
                  <span>{spec.v}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/surf/rentals"
              className="inline-flex items-center gap-2 bg-[#E9B65C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase transition-colors hover:bg-[#FAF8F3]"
            >
              <span>{t("specLength")}</span>
            </Link>

            {showInteractive3D && (
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="inline-flex items-center gap-2 border border-[#FAF8F3]/25 px-4 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FAF8F3] uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("resetView")}</span>
              </button>
            )}

            {hydrated && webglSupported && !reducedMotion && !lowPerformance && (
              <button
                type="button"
                onClick={() => setForceStatic((v) => !v)}
                className="text-xs text-[#F5EFE4]/65 underline underline-offset-4 hover:text-[#E9B65C]"
              >
                {t("toggleStatic")}
              </button>
            )}
          </div>
        </div>

        {/* Right Interactive 3D Stage */}
        <div className="relative lg:col-span-7">
          <div className="relative h-[460px] w-full border border-[#FAF8F3]/12 bg-[#123F49]/25 sm:h-[560px]">
            {/* Corner Amazigh Star framing marks */}
            <TitritStar className="pointer-events-none absolute top-4 start-4 h-4 w-4 opacity-70" />
            <TitritStar className="pointer-events-none absolute bottom-4 end-4 h-4 w-4 opacity-70" />

            {showInteractive3D ? (
              <WebGLErrorBoundary fallback={staticFallback}>
                <LazySurfboardCanvas
                  scrollProgress={scrollProgress}
                  resetSignal={resetSignal}
                  onError={() => setWebglFailed(true)}
                />
              </WebGLErrorBoundary>
            ) : (
              staticFallback
            )}

            {showInteractive3D && (
              <div className="pointer-events-none absolute bottom-4 start-4 inline-flex items-center gap-2 border border-[#FAF8F3]/15 bg-[#17252B]/75 px-3 py-1.5 text-[11px] tracking-wider text-[#F5EFE4]/85 backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E9B65C]" aria-hidden="true" />
                <span>{t("hint")}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
