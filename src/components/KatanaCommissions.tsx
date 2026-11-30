"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const BLADE_KANJI = ["壱", "弐", "参", "肆"];

const SERVICE_ART: Record<string, string> = {
  "01": "/services/01-agentic.jpg",
  "02": "/services/02-vision.jpg",
  "03": "/services/03-fullstack.jpg",
  "04": "/services/04-enterprise.jpg",
};

export function KatanaCommissions() {
  const [activeCode, setActiveCode] = useState<string>("01");

  return (
    <div className="space-y-4">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--fg-muted)" }}>
        HOVER OR TAP ANY SHUTTER BLADE TO EXPAND
      </p>

      {/* 4-Blade Expanding Manga Shutter Accordion */}
      <div
        className="flex flex-col gap-2.5 lg:h-[460px] lg:flex-row"
        role="list"
        aria-label="Commission services"
      >
        {PORTFOLIO.services.map((svc, idx) => {
          const isOpen = activeCode === svc.code;
          const artSrc = SERVICE_ART[svc.code] ?? "/art/tokyo-night.jpg";

          return (
            <div
              key={svc.code}
              role="listitem"
              onMouseEnter={() => setActiveCode(svc.code)}
              onClick={() => setActiveCode(svc.code)}
              data-drawn={isOpen ? "true" : "false"}
              className={`katana-row group relative flex cursor-pointer flex-col justify-between overflow-hidden border-2 transition-[flex-grow,border-color] duration-500 ease-out ${
                isOpen ? "min-h-[340px] lg:flex-[3.4]" : "min-h-[82px] lg:flex-[0.85]"
              }`}
              style={{
                borderColor: isOpen ? "var(--accent)" : "var(--border-strong)",
                backgroundColor: "var(--bg-panel)",
              }}
            >
              {/* Full-Bleed Unique Monochrome Manga Artwork Backdrop */}
              <Image
                src={artSrc}
                alt={svc.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`object-cover grayscale transition-all duration-700 ease-out ${
                  isOpen
                    ? "scale-105 opacity-45 contrast-125"
                    : "scale-100 opacity-20 contrast-110 group-hover:opacity-35"
                }`}
              />

              {/* Darkroom Gradient Scrim for Crisp Legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isOpen
                    ? "linear-gradient(180deg, rgba(11,11,14,0.42) 0%, rgba(11,11,14,0.74) 55%, rgba(11,11,14,0.96) 100%)"
                    : "linear-gradient(180deg, rgba(11,11,14,0.72) 0%, rgba(11,11,14,0.92) 100%)",
                }}
              />

              {/* Metallic Diagonal Shine Sweep on Expand */}
              <div
                aria-hidden="true"
                className="katana-glint pointer-events-none absolute inset-y-0 left-0 w-36 opacity-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)",
                }}
              />

              {/* Top Blade Index Bar */}
              <div className="relative z-10 flex items-center justify-between p-5">
                <span
                  className="font-mono-tech inline-flex h-7 min-w-[32px] items-center justify-center border px-1.5 text-xs font-bold tracking-widest"
                  style={{
                    borderColor: isOpen ? "var(--accent)" : "var(--border-strong)",
                    backgroundColor: isOpen ? "var(--accent)" : "rgba(11,11,14,0.75)",
                    color: isOpen ? "var(--accent-fg)" : "var(--fg)",
                  }}
                >
                  {svc.code}
                </span>
                <span
                  className="font-kanji text-xl font-bold"
                  style={{ color: isOpen ? "var(--accent)" : "var(--fg-subtle)" }}
                >
                  {BLADE_KANJI[idx]}
                </span>
              </div>

              {/* Collapsed Spine Title (Desktop only when folded) */}
              {!isOpen && (
                <div className="relative z-10 hidden flex-1 items-center justify-center px-3 pb-6 lg:flex">
                  <p
                    className="font-display select-none whitespace-nowrap text-2xl uppercase tracking-widest text-white/80"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {svc.title}
                  </p>
                </div>
              )}

              {/* Mobile Collapsed Title */}
              {!isOpen && (
                <div className="relative z-10 px-5 pb-5 lg:hidden">
                  <h4 className="font-display text-2xl uppercase tracking-wide text-white">
                    {svc.title}
                  </h4>
                </div>
              )}

              {/* Expanded Blade Content */}
              {isOpen && (
                <div className="relative z-10 mt-auto p-6 sm:p-7">
                  <p
                    className="font-mono-tech text-[10px] uppercase tracking-[0.24em]"
                    style={{ color: "var(--accent)" }}
                  >
                    COMMISSION {svc.code} // DEVELOPED SPEC
                  </p>
                  <h4 className="font-display mt-1.5 text-3xl uppercase tracking-wide text-white sm:text-4xl">
                    {svc.title}
                  </h4>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-300">
                    {svc.summary}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {svc.deliverables.map((d) => (
                      <span
                        key={d}
                        className="font-mono-tech border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm"
                      >
                        + {d}
                      </span>
                    ))}
                  </div>

                  {/* Direct Proof CTA */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <Link
                      href={`/frames/${svc.proofSlug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-tech inline-flex items-center gap-2 border px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5"
                      style={{
                        backgroundColor: "var(--accent)",
                        borderColor: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                    >
                      <span>Proof: {svc.proofTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      href="/#contact"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-300 transition-colors hover:text-[var(--accent)]"
                    >
                      Start Sprint →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
