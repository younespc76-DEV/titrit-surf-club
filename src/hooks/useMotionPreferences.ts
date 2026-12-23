"use client";

import { useEffect, useState } from "react";

export interface MotionPreferences {
  reducedMotion: boolean;
  lowPerformance: boolean;
  webglSupported: boolean;
  hydrated: boolean;
}

export function useMotionPreferences(): MotionPreferences {
  const [prefs, setPrefs] = useState<MotionPreferences>({
    reducedMotion: false,
    lowPerformance: false,
    webglSupported: true,
    hydrated: false,
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const detectWebGL = (): boolean => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
      } catch {
        return false;
      }
    };

    const detectLowPerf = (): boolean => {
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const cores = nav.hardwareConcurrency ?? 4;
      const memory = nav.deviceMemory ?? 4;
      const saveData = Boolean(nav.connection?.saveData);
      return saveData || cores <= 2 || memory <= 2;
    };

    const update = () => {
      setPrefs({
        reducedMotion: media.matches,
        lowPerformance: detectLowPerf(),
        webglSupported: detectWebGL(),
        hydrated: true,
      });
    };

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return prefs;
}
