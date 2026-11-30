import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Film, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-16 sm:py-24">
      {/* Full-Bleed Rainy Alley Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/art/manga-404-alley.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20 grayscale contrast-125"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 15%, var(--bg) 82%)",
          }}
        />
      </div>
      <div className="safelight-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      {/* Giant Background Outlined 404 Watermark */}
      <span
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute select-none text-[clamp(12rem,34vw,26rem)] leading-none opacity-[0.07]"
      >
        404
      </span>

      {/* Torn 35mm Film Frame Card */}
      <div className="manga-panel relative z-10 w-full max-w-3xl overflow-hidden shadow-2xl">
        <div className="sprocket-strip" aria-hidden="true" />

        {/* Film Telemetry Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2.5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
              LIGHT LEAK DETECTED // FRAME 404
            </span>
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
            ROLL 01 · UNDEVELOPED NEGATIVE
          </span>
        </div>

        {/* Dramatic Split: Rainy Alley Film Art + Copy */}
        <div className="grid md:grid-cols-12">
          {/* Left Manga Panel */}
          <div className="relative min-h-[240px] border-b bg-black md:col-span-5 md:border-b-0 md:border-r" style={{ borderColor: "var(--border)" }}>
            <Image
              src="/art/manga-404-alley.jpg"
              alt="Monochrome manga rainy back-alley with coiled 35mm film strip on wet pavement"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover grayscale contrast-125"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: "linear-gradient(180deg, transparent 40%, rgba(11,11,14,0.88) 100%)",
              }}
            />
            <span
              className="font-kanji absolute bottom-3 left-4 text-2xl font-bold text-white/90"
              aria-hidden="true"
            >
              欠落頁
            </span>
          </div>

          {/* Right Editorial Copy & Actions */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
                OVEREXPOSED // MISSING PAGE
              </p>
              <h1 className="font-display mt-2 text-6xl leading-none sm:text-7xl">
                FRAME <span className="text-outline-accent">404</span>
              </h1>
              <p className="font-editorial mt-3 text-2xl leading-snug sm:text-3xl">
                This exposure was burned in the darkroom.
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                The route you requested doesn&apos;t exist on Roll 01—or it was sliced off the
                contact sheet during editing. Rewind to the opening frame or inspect all 14 shipped
                projects in the archive.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t pt-5" style={{ borderColor: "var(--border)" }}>
              <Link
                href="/#opening"
                className="font-mono-tech inline-flex items-center gap-2 border px-5 py-3 text-xs font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  borderColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Rewind to 00A</span>
              </Link>

              <Link
                href="/frames"
                className="font-mono-tech inline-flex items-center gap-2 border px-5 py-3 text-xs uppercase tracking-widest transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
              >
                <Film className="h-3.5 w-3.5" />
                <span>Full Archive (14)</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="sprocket-strip" aria-hidden="true" />
      </div>
    </section>
  );
}
