"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";

function getStageLabel(pct: number) {
  if (pct < 35) return "LOADING ROLL 01 // 暗室準備";
  if (pct < 70) return "DEVELOPING NEGATIVES // 現像中";
  if (pct < 100) return "CALIBRATING SAFELIGHT // 露出調整";
  return "EXPOSURE READY // 完了";
}

export function DarkroomPreloader() {
  const { motionEnabled } = useDarkroom();
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    // Respect Motion Off accessibility setting immediately
    if (!motionEnabled) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let current = 0;
    const stepTimer = window.setInterval(() => {
      const increment = current < 75 ? Math.floor(Math.random() * 8) + 5 : Math.floor(Math.random() * 5) + 4;
      current = Math.min(100, current + increment);
      setPct(current);

      if (current >= 100) {
        window.clearInterval(stepTimer);
        window.setTimeout(() => {
          setSplitting(true);
          document.body.style.overflow = prevOverflow;
        }, 220);
        window.setTimeout(() => {
          setVisible(false);
        }, 880);
      }
    }, 52);

    return () => {
      window.clearInterval(stepTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [motionEnabled]);

  const handleSkip = () => {
    setPct(100);
    setSplitting(true);
    document.body.style.overflow = "";
    window.setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  const frameNum = String(Math.min(36, Math.round((pct / 100) * 36))).padStart(2, "0");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[120] overflow-hidden ${splitting ? "pointer-events-none" : ""}`}
    >
      {/* TOP MECHANICAL SHUTTER BLADE */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 border-b transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          backgroundColor: "var(--bg)",
          borderColor: splitting ? "var(--accent)" : "var(--border)",
          transform: splitting ? "translate3d(0, -102%, 0)" : "translate3d(0, 0, 0)",
        }}
      >
        <div className="sprocket-strip" aria-hidden="true" />
        <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

        {/* Top Viewfinder Telemetry */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-6 sm:px-10">
          <div className="flex items-center gap-2.5">
            <span
              className="animate-safelight-pulse inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 10px var(--accent)" }}
            />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
              {PORTFOLIO.brand.rollLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="font-mono-tech border px-3 py-1 text-[10px] uppercase tracking-widest transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)", color: "var(--fg-muted)" }}
          >
            Skip →
          </button>
        </div>
      </div>

      {/* BOTTOM MECHANICAL SHUTTER BLADE */}
      <div
        className="absolute inset-x-0 bottom-0 flex h-1/2 flex-col justify-end border-t transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          backgroundColor: "var(--bg)",
          borderColor: splitting ? "var(--accent)" : "var(--border)",
          transform: splitting ? "translate3d(0, 102%, 0)" : "translate3d(0, 0, 0)",
        }}
      >
        <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

        {/* Bottom Telemetry */}
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-6 pb-6 sm:px-10">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--fg-subtle)" }}>
            {PORTFOLIO.brand.isoLabel}
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--fg-muted)" }}>
            EXP {frameNum}A / 36A
          </span>
        </div>

        <div className="sprocket-strip" aria-hidden="true" />
      </div>

      {/* CENTER DEVELOPING STAGE (Fades cleanly right as blades split) */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 transition-all duration-300 ${
          splitting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Ambient Safelight Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{ backgroundColor: "var(--accent)" }}
        />

        {/* Corner Viewfinder Brackets */}
        <div className="relative w-full max-w-2xl px-6 py-10 text-center sm:px-12">
          <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2" style={{ borderColor: "var(--accent)" }} />
          <span aria-hidden="true" className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2" style={{ borderColor: "var(--accent)" }} />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2" style={{ borderColor: "var(--accent)" }} />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2" style={{ borderColor: "var(--accent)" }} />

          <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
            {getStageLabel(pct)}
          </p>

          {/* Dual-Layer Progressive Outline → Solid Fill Wordmark */}
          <div className="relative mx-auto mt-4 inline-block">
            <p className="font-display text-outline select-none text-[clamp(3rem,9vw,6.2rem)] leading-none uppercase tracking-tight opacity-35">
              {PORTFOLIO.brand.name}
            </p>
            <p
              aria-hidden="true"
              className="font-display pointer-events-none absolute inset-0 select-none text-[clamp(3rem,9vw,6.2rem)] leading-none uppercase tracking-tight transition-[clip-path] duration-75"
              style={{
                color: "var(--fg)",
                clipPath: `inset(0 ${100 - pct}% 0 0)`,
              }}
            >
              {PORTFOLIO.brand.name}
            </p>
          </div>

          {/* Exposure Progress Bar + Counter */}
          <div className="mx-auto mt-7 max-w-md">
            <div className="flex items-center justify-between font-mono-tech text-xs">
              <span style={{ color: "var(--fg-muted)" }}>DARKROOM SHUTTER</span>
              <span className="font-bold" style={{ color: "var(--accent)" }}>
                {String(pct).padStart(3, "0")}%
              </span>
            </div>
            <div
              className="mt-2 h-[3px] w-full overflow-hidden"
              style={{ backgroundColor: "var(--border-strong)" }}
            >
              <div
                className="h-full transition-[width] duration-75 ease-out"
                style={{
                  width: `${pct}%`,
                  backgroundColor: "var(--accent)",
                  boxShadow: "0 0 12px var(--accent)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
