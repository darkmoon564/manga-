"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Film, LayoutGrid, ArrowRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { DarkroomReveal } from "./DarkroomReveal";
import { EvidenceBoard } from "./EvidenceBoard";

export function ContactSheetSection() {
  const [viewMode, setViewMode] = useState<"grid" | "strip">("grid");

  return (
    <section id="frames" className="border-b py-20 sm:py-24" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + View Switcher */}
        <DarkroomReveal variant="slide-up">
          <div className="flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end" style={{ borderColor: "var(--border)" }}>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
                  第二章
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
                  CONTACT SHEET // SELECTED WORK (01A–06A)
                </span>
              </div>
              <h2 className="font-display mt-3 text-4xl uppercase tracking-wide sm:text-6xl">
                DEVELOPED FRAMES
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex border p-1"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
                role="group"
                aria-label="Project layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  className="font-mono-tech inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors"
                  style={{
                    backgroundColor: viewMode === "grid" ? "var(--accent)" : "transparent",
                    color: viewMode === "grid" ? "var(--accent-fg)" : "var(--fg-muted)",
                  }}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Contact Sheet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("strip")}
                  aria-pressed={viewMode === "strip"}
                  className="font-mono-tech inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors"
                  style={{
                    backgroundColor: viewMode === "strip" ? "var(--accent)" : "transparent",
                    color: viewMode === "strip" ? "var(--accent-fg)" : "var(--fg-muted)",
                  }}
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>35mm Strip</span>
                </button>
              </div>

              <Link
                href="/frames"
                className="font-mono-tech group inline-flex items-center gap-1.5 border px-3.5 py-2 text-[11px] uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <span>Full Archive</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </DarkroomReveal>

        {/* Frames Display: Grid vs Horizontal 35mm Strip */}
        <div
          className={
            viewMode === "grid"
              ? "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "film-rail mt-10 flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory"
          }
        >
          {PORTFOLIO.frames.map((frame, index) => (
            <DarkroomReveal
              key={frame.slug}
              variant="expose"
              delayMs={(index % 3) * 80}
              className={viewMode === "strip" ? "w-[85vw] shrink-0 snap-start sm:w-[420px]" : "h-full"}
            >
              <article className="group manga-panel viewfinder-card relative flex h-full flex-col justify-between overflow-hidden transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[inset_0_0_0_1.5px_var(--accent),0_22px_48px_-18px_var(--accent-glow)]">
                {/* Subtle Safelight Card Highlight on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 25% 15%, var(--accent-soft) 0%, transparent 72%)",
                  }}
                />
                <div className="relative z-10">
                  {/* Top Sprocket Rail */}
                  <div className="sprocket-strip" aria-hidden="true" />

                  {/* Frame Index Header */}
                  <div
                    className="flex items-center justify-between border-b px-4 py-2.5"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-xs font-bold" style={{ color: "var(--accent)" }}>
                        {frame.frameCode}
                      </span>
                      <span className="font-kanji text-xs" style={{ color: "var(--fg-subtle)" }}>
                        [{frame.kanjiIndex}]
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px]" style={{ color: "var(--fg-muted)" }}>
                      {frame.year} · {frame.status}
                    </span>
                  </div>

                  {/* Manga Panel Cutting Preview with Safelight Scanline Sweep */}
                  <Link href={`/frames/${frame.slug}`} className="relative block aspect-[16/10] overflow-hidden border-b bg-black" style={{ borderColor: "var(--border)" }}>
                    <Image
                      src={frame.aspectArt}
                      alt={`${frame.title} — manga panel artwork`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="darkroom-photo object-cover"
                    />
                    <div
                      className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-16 opacity-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 0%, var(--accent-glow) 50%, transparent 100%)",
                      }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-30 transition-opacity duration-500 group-hover:opacity-10"
                      style={{ backgroundColor: "var(--art-tint)" }}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                      style={{ background: "linear-gradient(180deg, transparent 0%, rgba(11,11,14,0.85) 100%)" }}
                    />
                    {frame.badge && (
                      <span
                        className="font-mono-tech absolute left-3 top-3 border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest shadow-md"
                        style={{
                          backgroundColor: "var(--accent)",
                          borderColor: "var(--accent)",
                          color: "var(--accent-fg)",
                        }}
                      >
                        {frame.badge}
                      </span>
                    )}
                    <span
                      className="font-kanji absolute bottom-2 right-3 text-lg font-bold opacity-80"
                      style={{ color: "#fff" }}
                      aria-hidden="true"
                    >
                      {frame.kanjiIndex}
                    </span>
                  </Link>

                  {/* Copy */}
                  <div className="p-5">
                    <Link href={`/frames/${frame.slug}`} className="group/title inline-flex items-start justify-between gap-2">
                      <h3 className="font-display text-2xl uppercase tracking-wide transition-colors group-hover/title:text-[var(--accent)]">
                        {frame.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 transition-transform duration-300 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5" style={{ color: "var(--accent)" }} />
                    </Link>
                    <p className="font-mono-tech mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
                      {frame.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                      {frame.summary}
                    </p>

                    {/* Metrics Row */}
                    <div
                      className="mt-4 grid grid-cols-3 gap-x-3 gap-y-2 border-y py-3"
                      style={{ borderColor: "var(--border)" }}
                    >
                      {frame.metrics.map((m) => (
                        <div key={m.label} className="min-w-0">
                          <p className="font-mono-tech break-words text-[11px] font-bold leading-tight sm:text-xs">{m.value}</p>
                          <p className="font-mono-tech mt-0.5 text-[9px] uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Tech Pills & Read Link */}
                <div className="relative z-10 flex items-center justify-between gap-3 px-5 pb-5">
                  <div className="flex flex-wrap gap-1.5">
                    {frame.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech border px-2 py-0.5 text-[10px]"
                        style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/frames/${frame.slug}`}
                    className="font-mono-tech shrink-0 text-xs font-semibold uppercase tracking-wider transition-colors hover:text-[var(--accent)]"
                  >
                    Inspect →
                  </Link>
                </div>
              </article>
            </DarkroomReveal>
          ))}
        </div>

        {/* Secondary Shelf: B-Roll Interactive Noir Evidence Board */}
        <EvidenceBoard />
      </div>
    </section>
  );
}
