"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";
import { DarkroomReveal } from "./DarkroomReveal";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TICKER = [
  "AGENTIC WORKFLOWS",
  "NEO4J KNOWLEDGE GRAPHS",
  "MULTIMODAL FORENSICS",
  "BENCHMARK-GATED EVALS",
  "FULL-STACK TYPESCRIPT",
  "SHIPPED IN PRODUCTION",
];

const KANJI_NUMS = ["壱", "弐", "参", "肆", "伍"];

const LAYER_SUBTITLES = [
  "What reasons, plans & acts",
  "What sees, detects & predicts",
  "What people touch & feel",
  "What remembers & grounds truth",
  "What scales & stays alive",
];

const PROJECT_SLUG_MAP: Record<string, string> = {
  "TruthTrace AI": "/frames/truthtrace-ai",
  "Context Layer": "/frames/enterprise-context-layer",
  "EvoFinance": "/frames/evofinance",
  "Proctoring AI": "/frames/proctoring-ai",
  "Hybrid Doc Engine": "/frames/hybrid-doc-engine",
  "Fathom AI": "/frames/fathom-ai-platform",
};

export function DevelopingBathsSection() {
  const { motionEnabled } = useDarkroom();
  const stackRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const outlineLineRef = useRef<HTMLDivElement>(null);
  const fillMaskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;

    const ctx = gsap.context(() => {
      // Subtle depth dimming on each full-bleed sticky plate as the next plate slides over it
      const plates = gsap.utils.toArray<HTMLElement>(".darkroom-plate");
      plates.forEach((plate, i) => {
        if (i === plates.length - 1) return;
        const nextPlate = plates[i + 1];
        if (!nextPlate) return;

        gsap.to(plate.querySelector(".plate-inner"), {
          opacity: 0.35,
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: nextPlate,
            start: "top 88%",
            end: "top 20%",
            scrub: true,
          },
        });
      });

      // Scroll-scrubbed Manifesto Banner
      if (bannerRef.current) {
        if (bgImgRef.current) {
          gsap.fromTo(
            bgImgRef.current,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: bannerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (outlineLineRef.current) {
          gsap.fromTo(
            outlineLineRef.current,
            { xPercent: 4 },
            {
              xPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: bannerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }

        if (fillMaskRef.current) {
          gsap.fromTo(
            fillMaskRef.current,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              ease: "none",
              scrollTrigger: {
                trigger: bannerRef.current,
                start: "top 78%",
                end: "bottom 35%",
                scrub: 0.8,
              },
            }
          );
        }
      }
    }, stackRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section ref={stackRef} id="stack" className="border-b" style={{ borderColor: "var(--border)" }}>
      {/* Intro Header Band */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <DarkroomReveal variant="slide-up">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
                  第三章
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
                  DEVELOPING BATHS // THE STACK (01–05)
                </span>
              </div>
              <h2 className="font-display mt-3 text-4xl uppercase tracking-wide sm:text-6xl">
                EVERY LAYER OF THE ROLL
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Five full-width darkroom exposure plates—scroll down to stack each layer of the
              engineering pipeline.
            </p>
          </div>
        </DarkroomReveal>
      </div>

      {/* Full-Bleed Monumental Sticky Darkroom Plates */}
      <div className="relative">
        {PORTFOLIO.stackLayers.map((layer, idx) => (
          <div
            key={layer.code}
            className="darkroom-plate sticky w-full overflow-hidden border-t"
            style={{
              top: `${64 + idx * 48}px`,
              zIndex: 10 + idx,
              borderColor: "var(--border-strong)",
              backgroundColor: idx % 2 === 0 ? "var(--bg)" : "var(--bg-elevated)",
              boxShadow: "0 -14px 40px -12px rgba(0, 0, 0, 0.72)",
            }}
          >
            {/* Subtle Darkroom Halftone + Ambient Corner Glow */}
            <div className="halftone-bg pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: "var(--accent)" }}
            />

            {/* Left Vertical Film-Index Margin Rail (Desktop) */}
            <div
              aria-hidden="true"
              className="font-mono-tech pointer-events-none absolute bottom-8 left-4 hidden -rotate-180 select-none text-[10px] uppercase tracking-[0.28em] xl:block"
              style={{ writingMode: "vertical-rl", color: "var(--fg-subtle)" }}
            >
              03 / 05 — ROLL 01 // PLATE {layer.code}
            </div>

            {/* Giant Subtle Kanji Watermark */}
            <span
              aria-hidden="true"
              className="font-kanji pointer-events-none absolute -bottom-10 right-8 select-none text-[10rem] font-bold leading-none opacity-[0.045] sm:text-[14rem]"
            >
              {KANJI_NUMS[idx]}
            </span>

            {/* Top Plate Index Strip (Always peeks cleanly when next plate stacks over it!) */}
            <div
              className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b px-5 py-2.5 sm:px-10 lg:px-16"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-tech inline-flex h-6 min-w-[28px] items-center justify-center px-1.5 text-[11px] font-bold tracking-wider"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  {layer.code}
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-[0.22em]">
                  {layer.bath}
                </span>
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-muted)" }}>
                {LAYER_SUBTITLES[idx]}
              </span>
            </div>

            {/* Plate Main Architectural Body */}
            <div className="plate-inner relative mx-auto flex min-h-[46vh] max-w-7xl flex-col justify-center px-5 py-12 sm:min-h-[54vh] sm:px-10 lg:px-16">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                {/* Left 7 cols: Monumental Display Word + Italic Serif Caption */}
                <div className="lg:col-span-7">
                  <h3 className="font-display text-[clamp(3.2rem,8.8vw,7.6rem)] leading-[0.88] uppercase tracking-tight">
                    {layer.bath}
                  </h3>
                  <p className="font-editorial mt-4 text-2xl italic sm:text-3xl" style={{ color: "var(--fg-muted)" }}>
                    {layer.title} — <span style={{ color: "var(--accent)" }}>{LAYER_SUBTITLES[idx]}</span>
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--fg-muted)" }}>
                    {layer.description}
                  </p>
                </div>

                {/* Right 5 cols: Crisp Tech Chips + Shipped Proof Links */}
                <div className="space-y-6 lg:col-span-5">
                  <ul className="flex flex-wrap gap-2.5">
                    {layer.items.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tech border px-3.5 py-2 text-xs uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          backgroundColor: "var(--bg-panel)",
                        }}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                    <span
                      className="font-mono-tech border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--fg)",
                      }}
                    >
                      USED IN
                    </span>
                    {layer.usedIn.map((proj) => {
                      const href = PROJECT_SLUG_MAP[proj];
                      return href ? (
                        <Link
                          key={proj}
                          href={href}
                          className="font-mono-tech group inline-flex items-center gap-1 text-xs uppercase tracking-wider transition-colors hover:text-[var(--accent)]"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          <span>{proj}</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
                        </Link>
                      ) : (
                        <span
                          key={proj}
                          className="font-mono-tech text-xs uppercase tracking-wider"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          {proj}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll-Scrubbed Outline-to-Fill Darkroom Manifesto Banner */}
      <div
        ref={bannerRef}
        className="relative z-30 overflow-hidden border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="relative flex min-h-[340px] w-full items-center overflow-hidden bg-black py-16 sm:min-h-[420px]">
          <div ref={bgImgRef} className="pointer-events-none absolute -inset-y-14 inset-x-0 will-change-transform">
            <Image
              src="/art/darkroom-desk.jpg"
              alt="Monochrome manga illustration of a midnight analog darkroom and developer desk"
              fill
              sizes="100vw"
              className="object-cover opacity-45 grayscale contrast-125"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,11,14,0.92) 0%, rgba(11,11,14,0.52) 50%, rgba(11,11,14,0.92) 100%)",
            }}
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono-tech text-xs uppercase tracking-[0.28em]" style={{ color: "var(--accent)" }}>
              DARKROOM MANIFESTO // 暗室宣言 · SCROLL TO DEVELOP
            </p>

            <div ref={outlineLineRef} className="relative mt-4 will-change-transform">
              <p
                className="font-display select-none text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.92] uppercase tracking-wide"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(244,241,234,0.45)",
                }}
              >
                DESIGNED WITH INK.
                <br />
                ENGINEERED TO SHIP.
              </p>

              <div
                ref={fillMaskRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: motionEnabled ? "inset(0 100% 0 0)" : "inset(0 0% 0 0)",
                }}
              >
                <p className="font-display text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.92] uppercase tracking-wide text-white">
                  DESIGNED WITH INK.
                  <br />
                  <span style={{ color: "var(--accent)" }}>ENGINEERED TO SHIP.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Opposing Kinetic Film Ticker */}
        <div
          className="overflow-hidden border-t py-3"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
          aria-hidden="true"
        >
          <div className="animate-marquee-reverse">
            {[...MANIFESTO_TICKER, ...MANIFESTO_TICKER].map((item, idx) => (
              <span
                key={idx}
                className="font-mono-tech mx-6 inline-flex items-center gap-6 text-xs uppercase tracking-[0.22em]"
                style={{ color: idx % 2 === 0 ? "var(--fg-muted)" : "var(--fg)" }}
              >
                <span>{item}</span>
                <span style={{ color: "var(--accent)" }}>//</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
