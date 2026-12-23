"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";

const SESSION_KEY = "titrit_intro_played_v1";

/**
 * Section 1: Signature Star-to-Wave Brand Introduction
 * - Plays once per browser session (~1.8s total)
 * - Immediately skipped when prefers-reduced-motion is enabled
 * - Never blocks interaction or waits for heavy media
 */
export function BrandIntroOverlay() {
  const { reducedMotion, hydrated } = useMotionPreferences();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);
  const wave1Ref = useRef<SVGPathElement>(null);
  const wave2Ref = useRef<SVGPathElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hydrated) return;
    if (reducedMotion) {
      sessionStorage.setItem(SESSION_KEY, "1");
      return;
    }
    const alreadySeen = sessionStorage.getItem(SESSION_KEY);
    if (alreadySeen) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    const raf = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(raf);
  }, [hydrated, reducedMotion]);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setVisible(false),
      });

      gsap.set(starRef.current, { scale: 0.25, opacity: 0, rotation: -28 });
      gsap.set(wordmarkRef.current, { opacity: 0, y: 14 });
      if (wave1Ref.current) {
        const len1 = wave1Ref.current.getTotalLength();
        gsap.set(wave1Ref.current, { strokeDasharray: len1, strokeDashoffset: len1 });
      }
      if (wave2Ref.current) {
        const len2 = wave2Ref.current.getTotalLength();
        gsap.set(wave2Ref.current, { strokeDasharray: len2, strokeDashoffset: len2 });
      }

      // Total timeline ~1.45 seconds — crisp, cinematic, never delays site access
      tl.to(starRef.current, { scale: 1.05, opacity: 1, rotation: 0, duration: 0.4 })
        .to(
          [wave1Ref.current, wave2Ref.current],
          { strokeDashoffset: 0, duration: 0.35, stagger: 0.06, ease: "power2.inOut" },
          "-=0.18"
        )
        .to(wordmarkRef.current, { opacity: 1, y: 0, duration: 0.28 }, "-=0.15")
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            opacity: 0.94,
            duration: 0.42,
            ease: "power4.inOut",
          },
          "+=0.12"
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#17252B] text-[#FAF8F3]"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <svg
          ref={starRef}
          viewBox="0 0 120 82"
          className="h-20 w-28 sm:h-24 sm:w-32"
          fill="none"
        >
          <path
            d="M60 4 Q62.8 36 92 39 Q62.8 42 60 68 Q57.2 42 28 39 Q57.2 36 60 4 Z"
            fill="#E9B65C"
          />
          <circle cx="60" cy="39" r="3" fill="#17252B" />
        </svg>

        <svg viewBox="0 0 220 34" className="h-7 w-48 sm:w-56" fill="none">
          <path
            ref={wave1Ref}
            d="M10 16 C45 2, 78 4, 110 16 C142 28, 175 28, 210 12"
            stroke="#FAF8F3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            ref={wave2Ref}
            d="M34 28 C66 16, 92 18, 116 26 C144 34, 168 32, 192 22"
            stroke="#E9B65C"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <div ref={wordmarkRef} className="space-y-1">
          <p className="font-display text-3xl font-bold tracking-[0.22em] text-[#FAF8F3] uppercase sm:text-4xl">
            TITRIT
          </p>
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#E9B65C] uppercase">
            SURF CLUB · <span className="font-tifinagh tracking-normal">ⵜⵉⵜⵔⵉⵜ</span>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-8 focus:border focus:border-[#E9B65C] focus:px-4 focus:py-2 focus:text-xs focus:text-[#FAF8F3]"
      >
        Skip introduction
      </button>
    </div>
  );
}
