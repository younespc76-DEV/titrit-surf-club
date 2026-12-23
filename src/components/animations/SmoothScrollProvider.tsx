"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const { reducedMotion, lowPerformance, hydrated } = useMotionPreferences();

  useEffect(() => {
    if (!hydrated || reducedMotion || lowPerformance) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let lenis: Lenis | null = null;
    let tickerCb: ((time: number) => void) | null = null;

    const init = () => {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.15,
      });

      lenis.on("scroll", ScrollTrigger.update);
      tickerCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    };

    const timer = window.setTimeout(init, 600);

    return () => {
      window.clearTimeout(timer);
      if (tickerCb) gsap.ticker.remove(tickerCb);
      lenis?.destroy();
    };
  }, [hydrated, reducedMotion, lowPerformance]);

  return <>{children}</>;
}
