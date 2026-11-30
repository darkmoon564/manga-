"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDarkroom } from "./DarkroomProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Inertial smooth scroll via Lenis synced to GSAP ScrollTrigger.
 * Cleanly disables itself when the user toggles Motion Off.
 */
export function SmoothScroll() {
  const { motionEnabled } = useDarkroom();

  useEffect(() => {
    if (!motionEnabled) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, [motionEnabled]);

  return null;
}
