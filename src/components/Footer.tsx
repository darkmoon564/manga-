"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const FOOTER_NAV = [
  { code: "00A", label: "Opening", href: "/#opening" },
  { code: "01A", label: "Contact Sheet", href: "/#frames" },
  { code: "02A", label: "Frame Archive", href: "/frames" },
  { code: "03A", label: "The Stack", href: "/#stack" },
  { code: "04A", label: "Behind the Lens", href: "/#story" },
  { code: "05A", label: "Call Sheet", href: "/#contact" },
];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
    >
      {/* Top 35mm Sprocket Strip */}
      <div className="sprocket-strip" aria-hidden="true" />
      <div className="halftone-bg pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        {/* Top Metadata & Columns Row */}
        <div
          className="grid gap-10 border-b pb-12 md:grid-cols-12"
          style={{ borderColor: "var(--border)" }}
        >
          {/* Left: End-of-Roll Stamp & Colophon (Click badge for secret Frame 37A) */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-frame-37"))}
              title="End of Roll 01..."
              className="inline-flex items-center gap-2.5 border px-3 py-1 transition-all duration-300 hover:scale-[1.03]"
              style={{ borderColor: "var(--accent)", backgroundColor: "var(--accent-soft)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
                END OF ROLL 01 // 暗室記録
              </span>
            </button>

            <p className="font-editorial mt-5 text-2xl leading-snug sm:text-3xl">
              Built with ink, darkroom discipline, and production-grade AI engineering.
            </p>

            <p className="mt-4 max-w-md text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Typeset in Anton, Instrument Serif, Space Grotesk, JetBrains Mono &amp; Shippori Mincho.
              Engineered with Next.js App Router, GSAP ScrollTrigger, Lenis &amp; live HTML5 Canvas.
            </p>
          </div>

          {/* Middle: Roll Index Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
              ROLL INDEX
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono-tech group inline-flex items-center gap-2.5 text-xs uppercase tracking-wider transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    <span className="text-[10px]" style={{ color: "var(--accent)" }}>
                      {item.code}
                    </span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Dispatch Links + Rewind Button */}
          <div className="flex flex-col justify-between gap-6 md:col-span-4">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
                DISPATCH CHANNELS
              </p>
              <ul className="mt-4 space-y-2.5">
                {PORTFOLIO.socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target={soc.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={soc.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="font-mono-tech group inline-flex items-center gap-2 text-xs uppercase tracking-wider transition-colors hover:text-[var(--accent)]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      <span>{soc.label}</span>
                      <span className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                        ({soc.handle})
                      </span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link
                href="/#opening"
                className="font-mono-tech group inline-flex items-center gap-2.5 border px-5 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-elevated)",
                }}
              >
                <span>Rewind to Frame 00A</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Signature Finale */}
        <div className="py-8 sm:py-10">
          <p
            aria-label={PORTFOLIO.brand.name}
            className="font-display text-outline select-none text-center text-[clamp(3.6rem,13.5vw,12rem)] leading-[0.84] uppercase tracking-tight transition-colors duration-500 hover:text-[var(--accent)]"
          >
            {PORTFOLIO.brand.name}
          </p>

          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
              © 2026 {PORTFOLIO.brand.name} · ALL EXPOSURES RESERVED
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-secrets-hints"))}
                className="font-mono-tech border px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--fg-muted)",
                }}
              >
                [ ? ] 5 Secrets
              </button>
              <span className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
                {PORTFOLIO.brand.isoLabel} · {PORTFOLIO.brand.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 35mm Sprocket Strip */}
      <div className="sprocket-strip" aria-hidden="true" />
    </footer>
  );
}
