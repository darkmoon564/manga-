"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

type ArchiveCategory = "ALL" | "FEATURED" | "B-ROLL";

export default function FramesArchivePage() {
  const [category, setCategory] = useState<ArchiveCategory>("ALL");
  const [activeTech, setActiveTech] = useState<string>("ALL");

  const techFilters = useMemo(() => {
    const counts = new Map<string, number>();
    PORTFOLIO.frames.forEach((f) =>
      f.stack.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))
    );
    PORTFOLIO.bRoll.forEach((b) =>
      b.stack.split("·").forEach((raw) => {
        const t = raw.trim();
        if (t) counts.set(t, (counts.get(t) ?? 0) + 1);
      })
    );
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([t]) => t);
    return ["ALL", ...top];
  }, []);

  const filteredFeatured = useMemo(() => {
    if (category === "B-ROLL") return [];
    if (activeTech === "ALL") return PORTFOLIO.frames;
    return PORTFOLIO.frames.filter((f) =>
      f.stack.some((t) => t.toLowerCase().includes(activeTech.toLowerCase()))
    );
  }, [category, activeTech]);

  const filteredBRoll = useMemo(() => {
    if (category === "FEATURED") return [];
    if (activeTech === "ALL") return PORTFOLIO.bRoll;
    return PORTFOLIO.bRoll.filter((b) =>
      b.stack.toLowerCase().includes(activeTech.toLowerCase())
    );
  }, [category, activeTech]);

  const totalAll = PORTFOLIO.frames.length + PORTFOLIO.bRoll.length;
  const totalVisible = filteredFeatured.length + filteredBRoll.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/#frames"
        className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-widest transition-colors hover:text-[var(--accent)]"
        style={{ color: "var(--fg-muted)" }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Roll 01</span>
      </Link>

      <div className="mt-6 border-b pb-8" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
            全作品
          </span>
          <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
            COMPLETE ARCHIVE // {totalVisible} OF {totalAll} PROJECTS
          </span>
        </div>
        <h1 className="font-display mt-3 text-5xl uppercase tracking-wide sm:text-7xl">
          FULL PROJECT ARCHIVE
        </h1>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div
            className="inline-flex border p-1"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            role="group"
            aria-label="Filter by project tier"
          >
            {(
              [
                { id: "ALL", label: `All (${totalAll})` },
                { id: "FEATURED", label: `Featured (${PORTFOLIO.frames.length})` },
                { id: "B-ROLL", label: `B-Roll & Lab (${PORTFOLIO.bRoll.length})` },
              ] as { id: ArchiveCategory; label: string }[]
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={active}
                  className="font-mono-tech px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors"
                  style={{
                    backgroundColor: active ? "var(--accent)" : "transparent",
                    color: active ? "var(--accent-fg)" : "var(--fg-muted)",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
          {techFilters.map((tech) => {
            const active = activeTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                aria-pressed={active}
                className="font-mono-tech border px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  backgroundColor: active ? "var(--accent-soft)" : "var(--bg-elevated)",
                  color: active ? "var(--accent)" : "var(--fg-muted)",
                }}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      {/* Part 1: Featured Case-Study Frames (01A–06A) */}
      {filteredFeatured.length > 0 && (
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              FEATURED EXPOSURES // DEEP-DIVE CASE STUDIES ({filteredFeatured.length})
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFeatured.map((frame) => (
              <article
                key={frame.slug}
                className="group manga-panel viewfinder-card relative flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[inset_0_0_0_1.5px_var(--accent),0_22px_48px_-18px_var(--accent-glow)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 25% 15%, var(--accent-soft) 0%, transparent 72%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="sprocket-strip" aria-hidden="true" />
                  <div
                    className="flex items-center justify-between border-b px-4 py-2"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
                  >
                    <span className="font-mono-tech text-xs font-bold" style={{ color: "var(--accent)" }}>
                      {frame.frameCode} · [{frame.kanjiIndex}]
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: "var(--fg-muted)" }}>
                      {frame.year} · {frame.status}
                    </span>
                  </div>

                  <Link href={`/frames/${frame.slug}`} className="relative block aspect-[16/10] overflow-hidden border-b bg-black" style={{ borderColor: "var(--border)" }}>
                    <Image
                      src={frame.aspectArt}
                      alt={`${frame.title} — manga panel artwork`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="darkroom-photo object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-25 transition-opacity duration-500 group-hover:opacity-10"
                      style={{ backgroundColor: "var(--art-tint)" }}
                    />
                  </Link>

                  <div className="p-5">
                    <Link href={`/frames/${frame.slug}`} className="inline-flex items-center gap-2">
                      <h3 className="font-display text-2xl uppercase tracking-wide transition-colors group-hover:text-[var(--accent)]">
                        {frame.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4" style={{ color: "var(--accent)" }} />
                    </Link>
                    <p className="font-mono-tech mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
                      {frame.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                      {frame.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 px-5 pb-5">
                  {frame.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border px-2 py-0.5 text-[10px]"
                      style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Part 2: B-Roll, Open-Source & Algorizz Lab Builds (B01–B08) */}
      {filteredBRoll.length > 0 && (
        <div className="mt-16 border-t pt-12" style={{ borderColor: "var(--border)" }}>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              B-ROLL EXHIBITS // OPEN-SOURCE &amp; ENTERPRISE BUILDS ({filteredBRoll.length})
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBRoll.map((item) => (
              <a
                key={item.code}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group manga-panel viewfinder-card flex flex-col justify-between p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                      EXHIBIT {item.code}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" style={{ color: "var(--fg-subtle)" }} />
                  </div>
                  <h3 className="font-display mt-3 text-2xl uppercase tracking-wide transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    {item.note}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--border)" }}>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
                    {item.stack}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {totalVisible === 0 && (
        <div className="manga-panel mt-12 p-10 text-center">
          <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            NO EXPOSURES MATCH &ldquo;{activeTech}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              setActiveTech("ALL");
            }}
            className="font-mono-tech mt-4 border px-4 py-2 text-xs uppercase tracking-wider hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)" }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
