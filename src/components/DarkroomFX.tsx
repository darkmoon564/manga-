"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDarkroom } from "./DarkroomProvider";

interface SlashBurst {
  id: number;
  x: number;
  y: number;
  angle: number;
  boosted: boolean;
}

interface ComboPop {
  id: number;
  x: number;
  y: number;
  label: string;
}

const SLASH_ANGLES = [-34, -18, 28, -44];

function getComboLabel(count: number): string {
  if (count >= 10) return `${count} HIT · IAIDO 卍`;
  if (count >= 5) return `${count} HIT · 斬!`;
  return `${count} HIT!`;
}

/**
 * 1. KatanaClickSlash + Rapid-Click Combo Counter (3+ rapid clicks).
 * 2. SafelightSpotlight: Subtle ambient darkroom safelight aura following the pointer.
 * 3. ScrollProgressBar: Thin top 35mm exposure progress rail.
 */
export function DarkroomFX() {
  const { motionEnabled, overdrive } = useDarkroom();
  const [scrollPct, setScrollPct] = useState(0);
  const [slashes, setSlashes] = useState<SlashBurst[]>([]);
  const [combos, setCombos] = useState<ComboPop[]>([]);

  const glowRef = useRef<HTMLDivElement>(null);
  const slashIdRef = useRef(0);
  const comboCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);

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

  // 2. Soft Safelight Aura + Katana Click Slash + Rapid-Click Combo Counter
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
      // Show only one crisp slash at a time
      setSlashes([{ id, x: e.clientX, y: e.clientY, angle, boosted: overdrive }]);

      window.setTimeout(() => {
        setSlashes((prev) => prev.filter((s) => s.id !== id));
      }, 420);

      // Rapid-click combo tracking (within 680ms)
      const now = Date.now();
      if (now - lastClickTimeRef.current <= 680) {
        comboCountRef.current += 1;
      } else {
        comboCountRef.current = 1;
      }
      lastClickTimeRef.current = now;

      if (comboCountRef.current >= 3) {
        if (comboCountRef.current === 3) {
          window.dispatchEvent(new CustomEvent("darkroom-secret-found", { detail: "combo" }));
        }
        const comboId = id;
        const label = getComboLabel(comboCountRef.current);
        setCombos([{ id: comboId, x: e.clientX, y: e.clientY - 18, label }]);
        window.setTimeout(() => {
          setCombos((prev) => prev.filter((c) => c.id !== comboId));
        }, 880);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled, overdrive]);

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
            <svg
              width={s.boosted ? 160 : 110}
              height={s.boosted ? 38 : 28}
              viewBox="0 0 110 28"
              fill="none"
            >
              <path
                d="M2 16 Q55 3 108 14 Q55 12 2 16 Z"
                fill="var(--accent)"
                opacity="0.92"
                style={{ filter: "drop-shadow(0 0 10px var(--accent))" }}
              />
              <path d="M8 15 Q55 6 102 14 Q55 11 8 15 Z" fill="#FFFFFF" />
              <circle cx="24" cy="7" r="1.5" fill="var(--accent)" />
              <circle cx="84" cy="20" r="1.4" fill="#FFFFFF" />
              <circle cx="62" cy="4" r="1.1" fill="var(--accent)" />
            </svg>
          </div>
        ))}

      {/* Rapid-Click Katana Combo Callouts */}
      {motionEnabled &&
        combos.map((c) => (
          <div
            key={c.id}
            aria-hidden="true"
            className="katana-combo-pop pointer-events-none fixed z-[91] select-none"
            style={{ left: `${c.x}px`, top: `${c.y}px` }}
          >
            <span
              className="font-display whitespace-nowrap border px-2 py-0.5 text-lg uppercase tracking-wider shadow-lg"
              style={{
                borderColor: "var(--accent)",
                backgroundColor: "rgba(11, 11, 14, 0.9)",
                color: "var(--accent)",
                textShadow: "0 0 12px var(--accent-glow)",
              }}
            >
              {c.label}
            </span>
          </div>
        ))}
    </>
  );
}
