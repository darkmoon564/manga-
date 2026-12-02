import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Stamp } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { DarkroomReveal } from "./DarkroomReveal";
import { KatanaCommissions } from "./KatanaCommissions";

const STORY_PANELS = [
  {
    num: "01",
    kanji: "起",
    act: "INTRO",
    label: "ORIGIN",
    span: "lg:col-span-7",
    accent: false,
    heading: "From AIML fundamentals to shipping full systems.",
    copy: "Trained in Computer Science (AIML) at JECRC University, Jaipur—I started with classical ML and CNNs at Xebia before diving deep into production LLMs and full-stack TypeScript.",
  },
  {
    num: "02",
    kanji: "承",
    act: "CRAFT",
    label: "PHILOSOPHY",
    span: "lg:col-span-5",
    accent: false,
    heading: "AI that survives real-world constraints.",
    copy: "Demos are easy; production is hard. I build with strict pre-action policy gates, benchmark-driven evals, deterministic fallbacks, and clean APIs that teams can actually maintain.",
  },
  {
    num: "03",
    kanji: "転",
    act: "TURN",
    label: "VELOCITY",
    span: "lg:col-span-5",
    accent: true,
    heading: "12+ enterprise builds + 22 open-source repos.",
    copy: "At Algorizz and on GitHub (@darkmoon564), I move fast across the full stack—from YOLOv11 and Neo4j knowledge graphs to React 19, Next.js, and MCP tool servers.",
  },
  {
    num: "04",
    kanji: "結",
    act: "NOW",
    label: "NEXT CHAPTER",
    span: "lg:col-span-7",
    accent: false,
    heading: "Building autonomous agents & high-craft products.",
    copy: "Focused on governed multi-agent systems, persistent agent memory (MemoryOS), multimodal verification, and full-stack AI products—open for freelance sprints and full-time roles.",
  },
];

export function StoryAndLogSection() {
  return (
    <section id="story" className="border-b" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        {/* Part 1: 4-Panel Manga Director's Note */}
        <div>
          <DarkroomReveal variant="slide-up">
            <div className="flex items-center gap-3">
              <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
                第四章
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
                DIRECTOR&apos;S NOTE // STORY &amp; EXPERIENCE
              </span>
            </div>
            <h2 className="font-display mt-3 text-4xl uppercase tracking-wide sm:text-6xl">
              BEHIND THE LENS
            </h2>
          </DarkroomReveal>

          {/* Dramatic Wide Midnight Train Window Manga Panel */}
          <DarkroomReveal variant="expose" delayMs={60}>
            <div className="manga-panel group mt-8 overflow-hidden">
              <div className="sprocket-strip" aria-hidden="true" />
              <div className="relative h-44 w-full overflow-hidden bg-black sm:h-56 lg:h-64">
                <Image
                  src="/art/manga-train.jpg"
                  alt="Monochrome seinen manga illustration of a lone hooded figure gazing out a rain-streaked midnight train window"
                  fill
                  sizes="100vw"
                  className="darkroom-photo object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-30 transition-opacity duration-500 group-hover:opacity-10"
                  style={{ backgroundColor: "var(--art-tint)" }}
                />
                <span
                  className="font-mono-tech absolute bottom-3 left-4 border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur-sm"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "rgba(11,11,14,0.82)",
                    color: "#fff",
                  }}
                >
                  CUT 04 // MIDNIGHT TRANSIT
                </span>
              </div>
              <div className="sprocket-strip" aria-hidden="true" />
            </div>
          </DarkroomReveal>

          {/* Asymmetric 4-Panel Kishōtenketsu Manga Page Spread (起・承・転・結) */}
          <div
            className="mt-5 grid gap-[3px] border-2 lg:grid-cols-12"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--border-strong)",
            }}
          >
            {STORY_PANELS.map((panel, idx) => (
              <DarkroomReveal
                key={panel.num}
                variant="shutter"
                delayMs={idx * 75}
                className={`${panel.span} h-full`}
              >
                <div
                  className="group relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:shadow-[inset_0_0_0_1.5px_var(--accent)] sm:p-7"
                  style={{
                    backgroundColor: "var(--bg-panel)",
                    backgroundImage: panel.accent
                      ? "linear-gradient(135deg, var(--accent-soft) 0%, transparent 72%)"
                      : "none",
                  }}
                >
                  {/* Subtle Safelight Hover Highlight Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 20% 20%, var(--accent-soft) 0%, transparent 72%)",
                    }}
                  />

                  {/* Subtle Manga Halftone Corner */}
                  <div
                    aria-hidden="true"
                    className="halftone-bg pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
                  />

                  {/* Giant Traditional 4-Act Kanji Watermark (起・承・転・結) */}
                  <span
                    aria-hidden="true"
                    className="font-kanji pointer-events-none absolute -bottom-5 right-3 select-none text-[6.5rem] font-bold leading-none transition-transform duration-500 group-hover:scale-105"
                    style={{
                      color: panel.accent ? "var(--accent)" : "var(--fg)",
                      opacity: panel.accent ? 0.14 : 0.055,
                    }}
                  >
                    {panel.kanji}
                  </span>

                  {/* Top Manga Narrator Caption Box */}
                  <div className="relative flex items-center justify-between gap-3">
                    <span
                      className="font-mono-tech inline-flex items-center gap-2 border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]"
                      style={{
                        borderColor: panel.accent ? "var(--accent)" : "var(--border-strong)",
                        backgroundColor: panel.accent ? "var(--accent)" : "var(--bg-elevated)",
                        color: panel.accent ? "var(--accent-fg)" : "var(--accent)",
                      }}
                    >
                      <span>{panel.num}</span>
                      <span>//</span>
                      <span>{panel.label}</span>
                    </span>
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-widest"
                      style={{ color: "var(--fg-subtle)" }}
                    >
                      ACT {panel.kanji} · {panel.act}
                    </span>
                  </div>

                  {/* Panel Editorial Content */}
                  <div className="relative mt-6 max-w-xl">
                    <h3 className="font-editorial text-2xl leading-snug transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl">
                      {panel.heading}
                    </h3>
                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: panel.accent ? "var(--fg)" : "var(--fg-muted)" }}
                    >
                      {panel.copy}
                    </p>
                  </div>
                </div>
              </DarkroomReveal>
            ))}
          </div>
        </div>

        {/* Part 2: 35mm Film-Track Career Timeline + Stamped Darkroom Lab Receipt Certifications */}
        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          {/* Left 7 Cols: Vertical 35mm Film-Track Timeline */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
              <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                FIELD LOG // 35MM CAREER TIMELINE
              </p>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
                2022 → 2026
              </span>
            </div>

            <div className="relative mt-8 space-y-7 pl-8 sm:pl-10">
              {/* Continuous Vertical Glowing Safelight Film Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-[11px] top-3 w-[2px]"
                style={{
                  background:
                    "linear-gradient(180deg, var(--accent) 0%, var(--border-strong) 65%, transparent 100%)",
                }}
              />

              {PORTFOLIO.experience.map((item, idx) => {
                const yearMark = idx === 0 ? "26" : idx === 1 ? "25" : "22";
                const arcLabel = `ARC 0${PORTFOLIO.experience.length - idx}`;

                return (
                  <DarkroomReveal key={`${item.org}-${item.period}`} variant="slide-up" delayMs={idx * 85}>
                    <div className="relative">
                      {/* Glowing Aperture Node Marker on Spine */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:-left-10"
                        style={{
                          borderColor: idx === 0 ? "var(--accent)" : "var(--border-strong)",
                          backgroundColor: "var(--bg)",
                          boxShadow: idx === 0 ? "0 0 14px var(--accent-glow)" : "none",
                        }}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${idx === 0 ? "animate-safelight-pulse" : ""}`}
                          style={{
                            backgroundColor: idx === 0 ? "var(--accent)" : "var(--fg-muted)",
                          }}
                        />
                      </span>

                      {/* Timeline Entry Card with Safelight Hover Highlight + Hollow Year Watermark */}
                      <div className="group manga-panel relative overflow-hidden p-6 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[inset_0_0_0_1.5px_var(--accent),0_18px_40px_-18px_var(--accent-glow)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(circle at 18% 18%, var(--accent-soft) 0%, transparent 72%)",
                          }}
                        />
                        <div className="halftone-bg pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />

                        {/* Oversized Hollow Year Watermark */}
                        <span
                          aria-hidden="true"
                          className="font-display text-outline pointer-events-none absolute -right-2 -top-4 select-none text-[6.5rem] leading-none opacity-[0.07] transition-opacity duration-300 group-hover:opacity-[0.14]"
                        >
                          {yearMark}
                        </span>

                        <div className="relative">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--border)" }}>
                            <div className="flex items-center gap-2.5">
                              <span
                                className="font-mono-tech border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest"
                                style={{
                                  borderColor: "var(--accent)",
                                  backgroundColor: "var(--accent-soft)",
                                  color: "var(--accent)",
                                }}
                              >
                                {arcLabel}
                              </span>
                              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg)" }}>
                                {item.period}
                              </span>
                            </div>
                            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
                              {item.location}
                            </span>
                          </div>

                          <h3 className="font-display mt-3.5 text-2xl uppercase tracking-wide transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                            {item.role}
                          </h3>
                          <p className="font-editorial text-xl italic" style={{ color: "var(--fg-muted)" }}>
                            {item.org}
                          </p>

                          <ul className="mt-4 space-y-2.5">
                            {item.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                                <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </DarkroomReveal>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Stamped Darkroom Lab Receipt Certifications */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
              <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                EXPOSURE LOG // LAB RECEIPTS
              </p>
              <div className="flex items-center gap-1.5">
                <Stamp className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
                  {PORTFOLIO.exposures.length} VERIFIED
                </span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {PORTFOLIO.exposures.map((exp, idx) => {
                const receiptBody = (
                  <>
                    {/* Semicircular Lab Ticket Side Notches */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-r"
                      style={{ backgroundColor: "var(--bg)", borderColor: "var(--border-strong)" }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-l"
                      style={{ backgroundColor: "var(--bg)", borderColor: "var(--border-strong)" }}
                    />

                    {/* Subtle Safelight Hover Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(circle at 85% 25%, var(--accent-soft) 0%, transparent 65%)",
                      }}
                    />

                    {/* Top Receipt Content + Rotated Circular Red Hanko Ink Stamp */}
                    <div className="relative flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                            {exp.code}
                          </span>
                          <span className="font-mono-tech text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                            // {exp.year}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold leading-snug transition-colors group-hover:text-[var(--accent)]">
                          {exp.event}
                        </p>
                        <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                          ISSUER: {exp.issuer}
                        </p>
                      </div>

                      {/* Circular Japanese Hanko-Style Verification Stamp */}
                      <div
                        className="flex h-12 w-12 shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-double text-center transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105"
                        style={{
                          borderColor: "var(--accent)",
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        <span className="font-kanji text-[10px] font-bold leading-none">証</span>
                        <span className="font-mono-tech mt-0.5 text-[7px] font-bold uppercase tracking-tighter leading-none">
                          {exp.placement.slice(0, 6)}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Perforated Barcode & Verify Strip */}
                    <div
                      className="relative mt-4 flex items-center justify-between gap-3 border-t border-dashed pt-2.5"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {/* Mini Thermal Barcode SVG */}
                        <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true" className="shrink-0 opacity-60">
                          <rect x="0" y="0" width="2" height="14" fill="currentColor" />
                          <rect x="4" y="0" width="1" height="14" fill="currentColor" />
                          <rect x="7" y="0" width="3" height="14" fill="currentColor" />
                          <rect x="12" y="0" width="1.5" height="14" fill="currentColor" />
                          <rect x="15" y="0" width="2.5" height="14" fill="currentColor" />
                          <rect x="20" y="0" width="1" height="14" fill="currentColor" />
                          <rect x="23" y="0" width="3" height="14" fill="currentColor" />
                          <rect x="28" y="0" width="1.5" height="14" fill="currentColor" />
                          <rect x="31" y="0" width="2" height="14" fill="currentColor" />
                        </svg>
                        <span className="font-mono-tech truncate text-[9px] uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
                          {exp.credentialId ? exp.credentialId : `VERIFIED-${exp.placement}`}
                        </span>
                      </div>

                      {exp.verifyUrl ? (
                        <span className="font-mono-tech inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      ) : (
                        <span className="font-mono-tech shrink-0 text-[9px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
                          SEALED ✓
                        </span>
                      )}
                    </div>
                  </>
                );

                return (
                  <DarkroomReveal key={exp.code} variant="stamp" delayMs={idx * 65}>
                    {exp.verifyUrl ? (
                      <a
                        href={exp.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block w-full min-w-0 overflow-hidden border px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_14px_32px_-16px_var(--accent-glow)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          backgroundColor: "var(--bg-panel)",
                        }}
                      >
                        {receiptBody}
                      </a>
                    ) : (
                      <div
                        className="group relative block w-full min-w-0 overflow-hidden border px-5 py-4 transition-all duration-300 hover:border-[var(--accent)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          backgroundColor: "var(--bg-panel)",
                        }}
                      >
                        {receiptBody}
                      </div>
                    )}
                  </DarkroomReveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part 3: Commissions / Services with Monolith Silhouette Backdrop */}
        <div className="relative mt-20 overflow-hidden border-t pt-16" style={{ borderColor: "var(--border)" }}>
          <div className="manga-panel relative mb-10 overflow-hidden">
            <div className="relative h-44 w-full overflow-hidden bg-black sm:h-52">
              <Image
                src="/art/manga-monolith.jpg"
                alt="Monochrome manga engineer silhouette facing towering server monoliths"
                fill
                sizes="100vw"
                className="object-cover object-center opacity-50 grayscale contrast-125"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(11,11,14,0.92) 0%, rgba(11,11,14,0.55) 55%, rgba(11,11,14,0.9) 100%)",
                }}
              />
              <div className="relative flex h-full flex-col justify-between p-6 sm:flex-row sm:items-end sm:p-8">
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                    COMMISSIONS // WHAT I SHIP FOR TEAMS
                  </p>
                  <h3 className="font-display mt-2 text-3xl uppercase tracking-wide text-white sm:text-5xl">
                    AVAILABLE FOR HIRE
                  </h3>
                </div>
                <Link
                  href="/#contact"
                  className="font-mono-tech mt-4 inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold uppercase tracking-widest sm:mt-0"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  Book a sprint →
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Horizontal Interactive Katanas (Hover/Tap to Unsheathe Blade) */}
          <KatanaCommissions />
        </div>
      </div>
    </section>
  );
}
