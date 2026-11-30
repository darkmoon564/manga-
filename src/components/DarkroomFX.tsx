"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDarkroom } from "./DarkroomProvider";

interface SlashBurst {
  id: number;
  x: number;
  y: number;
  angle: number;
}

const SLASH_ANGLES = [-34, -18, 28, -44];

/**
 * 1. KatanaClickSlash: Razor-sharp glowing manga katana slash arc on click.
 * 2. SafelightSpotlight: Subtle ambient darkroom safelight aura following the pointer.
 * 3. ScrollProgressBar: Thin top 35mm exposure progress rail.
 * 4. AperturePreloader: Fast once-per-session "DEVELOPING ROLL 01" shutter reveal.
 */
export function DarkroomFX() {
  const { motionEnabled } = useDarkroom();
  const [scrollPct, setScrollPct] = useState(0);
  const [slashes, setSlashes] = useState<SlashBurst[]>([]);

  const glowRef = useRef<HTMLDivElement>(null);
  const slashIdRef = useRef(0);

  // 1. Scroll progress tracker
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 3. Soft Safelight Aura + Katana Click Slash Effect
  useEffect(() => {
    if (!motionEnabled || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        if (glowRef.current) glowRef.current.style.opacity = "1";
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onLeave = () => {
      visible = false;
      if (glowRef.current) glowRef.current.style.opacity = "0";
    };

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea")) return;

      const id = ++slashIdRef.current;
      const angle = SLASH_ANGLES[id % SLASH_ANGLES.length];
      setSlashes((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, angle }]);

      window.setTimeout(() => {
        setSlashes((prev) => prev.filter((s) => s.id !== id));
      }, 420);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled]);

  return (
    <>
      {/* Top 35mm Exposure Progress Rail */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${scrollPct}%`,
            backgroundColor: "var(--accent)",
            boxShadow: "0 0 10px var(--accent)",
          }}
        />
      </div>

      {/* Soft Safelight Spotlight */}
      {motionEnabled && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[35] hidden h-[400px] w-[400px] rounded-full opacity-0 transition-opacity duration-300 lg:block"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft) 0%, transparent 65%)",
            filter: "blur(24px)",
          }}
        />
      )}

      {/* Katana Slash Click Bursts */}
      {motionEnabled &&
        slashes.map((s) => (
          <div
            key={s.id}
            aria-hidden="true"
            className="katana-click-slash pointer-events-none fixed z-[90]"
            style={
              {
                left: `${s.x}px`,
                top: `${s.y}px`,
                "--slash-angle": `${s.angle}deg`,
              } as React.CSSProperties
            }
          >
            <svg width="110" height="28" viewBox="0 0 110 28" fill="none">
              {/* Outer Accent Slash Aura */}
              <path
                d="M2 16 Q55 3 108 14 Q55 12 2 16 Z"
                fill="var(--accent)"
                opacity="0.88"
                style={{ filter: "drop-shadow(0 0 8px var(--accent))" }}
              />
              {/* Razor-Sharp White Blade Core */}
              <path d="M8 15 Q55 6 102 14 Q55 11 8 15 Z" fill="#FFFFFF" />
              {/* Tiny Ink Sparks */}
              <circle cx="24" cy="7" r="1.5" fill="var(--accent)" />
              <circle cx="84" cy="20" r="1.4" fill="#FFFFFF" />
              <circle cx="62" cy="4" r="1.1" fill="var(--accent)" />
            </svg>
          </div>
        ))}
    </>
  );
}
