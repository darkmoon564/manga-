"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";

interface StringEdge {
  from: string;
  to: string;
  label: string;
}

const EDGES: StringEdge[] = [
  { from: "B01", to: "B02", label: "Graph Memory" },
  { from: "B02", to: "B05", label: "Agent Tooling" },
  { from: "B01", to: "B05", label: "Agent Core" },
  { from: "B03", to: "B04", label: "Next.js AI" },
  { from: "B04", to: "B05", label: "LLM Pipeline" },
  { from: "B06", to: "B07", label: "GPT-4o Data" },
  { from: "B07", to: "B08", label: "Enterprise ML" },
  { from: "B06", to: "B08", label: "Anomaly Ops" },
];

const CLUSTER_META: Record<string, { tag: string; tilt: number; offsetClass: string }> = {
  B01: { tag: "AGENT GRAPH", tilt: -2.1, offsetClass: "lg:mt-0" },
  B02: { tag: "AGENT GRAPH", tilt: 1.7, offsetClass: "lg:mt-7" },
  B03: { tag: "AI WEB", tilt: -1.4, offsetClass: "lg:mt-1" },
  B04: { tag: "AI WEB", tilt: 2.2, offsetClass: "lg:mt-8" },
  B05: { tag: "MCP / AGENTS", tilt: 1.5, offsetClass: "lg:mt-2" },
  B06: { tag: "ENTERPRISE ML", tilt: -2.0, offsetClass: "lg:mt-8" },
  B07: { tag: "ENTERPRISE ML", tilt: 1.4, offsetClass: "lg:mt-0" },
  B08: { tag: "ENTERPRISE ML", tilt: -1.6, offsetClass: "lg:mt-6" },
};

interface PinCoord {
  x: number;
  y: number;
}

export function EvidenceBoard() {
  const { motionEnabled } = useDarkroom();
  const boardRef = useRef<HTMLDivElement>(null);
  const [pins, setPins] = useState<Record<string, PinCoord>>({});
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const measurePins = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const boardRect = board.getBoundingClientRect();
    const next: Record<string, PinCoord> = {};

    board.querySelectorAll<HTMLElement>("[data-pin-code]").forEach((el) => {
      const code = el.getAttribute("data-pin-code");
      if (!code) return;
      const r = el.getBoundingClientRect();
      next[code] = {
        x: r.left - boardRect.left + r.width / 2,
        y: r.top - boardRect.top + r.height / 2,
      };
    });

    setPins(next);
  }, []);

  useEffect(() => {
    measurePins();
    const raf = window.requestAnimationFrame(measurePins);
    const timer = window.setTimeout(measurePins, 350);
    window.addEventListener("resize", measurePins, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("resize", measurePins);
    };
  }, [measurePins]);

  // Connected neighbor set for live hover illumination
  const connectedCodes = useMemo(() => {
    if (!hoveredCode) return new Set<string>();
    const set = new Set<string>([hoveredCode]);
    for (const edge of EDGES) {
      if (edge.from === hoveredCode) set.add(edge.to);
      if (edge.to === hoveredCode) set.add(edge.from);
    }
    return set;
  }, [hoveredCode]);

  return (
    <div className="mt-20">
      {/* Section Header */}
      <div
        className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-4"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            B-ROLL // NOIR EVIDENCE BOARD
          </p>
          <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>
            Open-source tools &amp; enterprise prototypes pinned and linked by architecture—hover any exhibit to trace the red string.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
            CASE #01 · {PORTFOLIO.bRoll.length} EXHIBITS · {EDGES.length} LINKS
          </span>
        </div>
      </div>

      {/* Physical Darkroom Evidence Board Container */}
      <div
        ref={boardRef}
        className="relative overflow-hidden border-2 p-5 sm:p-8 lg:p-10"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-elevated)",
          boxShadow: "inset 0 0 80px rgba(0,0,0,0.45)",
        }}
      >
        {/* Subtle Board Coordinate Grid + Halftone Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="halftone-bg pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

        {/* Corner Masking Tape Details */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 top-3 h-5 w-20 -rotate-45 opacity-35"
          style={{ backgroundColor: "var(--fg-muted)" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 top-3 h-5 w-20 rotate-45 opacity-35"
          style={{ backgroundColor: "var(--fg-muted)" }}
        />

        {/* Pinned Case Header Sticky Note */}
        <div className="relative z-20 mb-8 flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex items-center gap-2.5 border px-3 py-1.5"
            style={{
              borderColor: "var(--accent)",
              backgroundColor: "var(--bg-panel)",
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }}
            />
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
              ACTIVE INVESTIGATION // LAB ARCHIVE
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {["AGENT GRAPH", "AI WEB", "ENTERPRISE ML"].map((cluster) => (
              <span
                key={cluster}
                className="font-mono-tech border px-2 py-0.5 text-[9px] uppercase tracking-widest"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg-muted)",
                }}
              >
                ● {cluster}
              </span>
            ))}
          </div>
        </div>

        {/* SVG Layer: Pin-to-Pin Red Investigation Strings */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
        >
          {EDGES.map((edge) => {
            const p1 = pins[edge.from];
            const p2 = pins[edge.to];
            if (!p1 || !p2) return null;

            const isHighlighted =
              hoveredCode !== null && (edge.from === hoveredCode || edge.to === hoveredCode);
            const isDimmed = hoveredCode !== null && !isHighlighted;

            const midX = (p1.x + p2.x) / 2;
            const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            const sag = Math.min(34, dist * 0.08);
            const midY = (p1.y + p2.y) / 2 + sag;
            const pathD = `M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                {/* Base taut yarn */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={isHighlighted ? 2.4 : 1.35}
                  strokeOpacity={isHighlighted ? 0.95 : isDimmed ? 0.14 : 0.45}
                  style={{
                    transition: "stroke-opacity 240ms ease, stroke-width 240ms ease",
                    filter: isHighlighted ? "drop-shadow(0 0 6px var(--accent))" : "none",
                  }}
                />
                {/* Animated pulse overlay when highlighted */}
                {isHighlighted && motionEnabled && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={1.2}
                    strokeDasharray="6 10"
                    strokeOpacity={0.75}
                    className="evidence-string-pulse"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Pinned Evidence Cards Grid (Organic Staggered Layout) */}
        <div className="relative z-20 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {PORTFOLIO.bRoll.map((item) => {
            const meta = CLUSTER_META[item.code] ?? { tag: "LAB", tilt: 0, offsetClass: "" };
            const isHovered = hoveredCode === item.code;
            const isConnected = connectedCodes.has(item.code);
            const isDimmed = hoveredCode !== null && !isConnected;

            return (
              <div key={item.code} className={`${meta.offsetClass} relative`}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredCode(item.code)}
                  onMouseLeave={() => setHoveredCode(null)}
                  onFocus={() => setHoveredCode(item.code)}
                  onBlur={() => setHoveredCode(null)}
                  style={{
                    transform: isHovered
                      ? "rotate(0deg) translateY(-6px) scale(1.03)"
                      : `rotate(${meta.tilt}deg)`,
                    opacity: isDimmed ? 0.42 : 1,
                    borderColor: isHovered || (hoveredCode && isConnected)
                      ? "var(--accent)"
                      : "var(--border-strong)",
                    backgroundColor: "var(--bg-panel)",
                    boxShadow: isHovered
                      ? "0 24px 48px -16px rgba(0,0,0,0.85), 0 0 28px -10px var(--accent-glow)"
                      : "0 12px 26px -14px rgba(0,0,0,0.65)",
                  }}
                  className="group relative flex flex-col justify-between border p-5 pt-6 transition-all duration-300 ease-out"
                >
                  {/* 3D Crimson Thumbtack Pushpin (Anchor point for SVG red strings!) */}
                  <span
                    data-pin-code={item.code}
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 z-30 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-125"
                    style={{
                      borderColor: "rgba(255,255,255,0.45)",
                      background:
                        "radial-gradient(circle at 35% 30%, #ff7b85 0%, var(--accent) 55%, #5c0f15 100%)",
                      boxShadow: isHovered
                        ? "0 0 14px var(--accent), 0 4px 8px rgba(0,0,0,0.7)"
                        : "0 4px 7px rgba(0,0,0,0.65)",
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/75" />
                  </span>

                  {/* Top Case Header */}
                  <div>
                    <div
                      className="flex items-center justify-between border-b pb-2"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span
                        className="font-mono-tech text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: "var(--accent)" }}
                      >
                        EXHIBIT {item.code}
                      </span>
                      <span
                        className="font-mono-tech text-[9px] uppercase tracking-wider"
                        style={{ color: "var(--fg-subtle)" }}
                      >
                        {meta.tag}
                      </span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-2">
                      <h4 className="font-display text-2xl uppercase leading-none tracking-wide transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </h4>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                        style={{ color: "var(--fg-subtle)" }}
                      />
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                      {item.note}
                    </p>
                  </div>

                  {/* Bottom Evidence Stamp */}
                  <div
                    className="mt-4 flex items-center justify-between border-t border-dashed pt-2.5"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <span
                      className="font-mono-tech truncate text-[10px] uppercase tracking-wider"
                      style={{ color: "var(--fg-subtle)" }}
                    >
                      {item.stack}
                    </span>
                    <span
                      className="font-mono-tech shrink-0 text-[9px] font-bold uppercase tracking-widest transition-opacity duration-200"
                      style={{
                        color: "var(--accent)",
                        opacity: isHovered ? 1 : 0,
                      }}
                    >
                      TRACE ↗
                    </span>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
