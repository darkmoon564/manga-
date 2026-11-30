"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Aperture, Contrast } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";

gsap.registerPlugin(ScrollTrigger);

const TICKER_ITEMS = [
  "AI ENGINEERING & MULTI-AGENT SYSTEMS",
  "35MM DARKROOM CRAFT",
  "PYTHON · TYPESCRIPT · NEXT.JS · LANGGRAPH",
  "COMPUTER VISION & MULTIMODAL FORENSICS",
  "SHIPPED TO PRODUCTION",
  "NO FLUFF · GOVERNED AI",
];

export function HeroSection() {
  const { brand } = PORTFOLIO;
  const { motionEnabled } = useDarkroom();
  const [isNegative, setIsNegative] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const firstWordRef = useRef<HTMLSpanElement>(null);
  const lastWordRef = useRef<HTMLSpanElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const nameParts = brand.name.split(" ");
  const firstName = nameParts[0] ?? brand.name;
  const lastName = nameParts.slice(1).join(" ");

  // Scroll-scrubbed GSAP parallax & opposing typography split
  useEffect(() => {
    if (!motionEnabled) return;
    const ctx = gsap.context(() => {
      if (firstWordRef.current) {
        gsap.to(firstWordRef.current, {
          xPercent: -9,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
      if (lastWordRef.current) {
        gsap.to(lastWordRef.current, {
          xPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
      if (frameWrapRef.current) {
        gsap.to(frameWrapRef.current, {
          y: -70,
          rotate: 2.2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  // 3D interactive cursor tilt on hero 35mm film frame
  const handleFrameMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!motionEnabled || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.style.transform = `perspective(1000px) rotateY(${px * 14}deg) rotateX(${-py * 12}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleFrameMouseLeave = () => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
  };

  return (
    <section
      ref={sectionRef}
      id="opening"
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Ambient Safelight Glow + Halftone Field */}
      <div className="safelight-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="halftone-bg pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        {/* Top Film Metadata Bar */}
        <div
          className="hero-stagger-1 mb-8 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
              第一章
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
              FRAME 00A // {brand.isoLabel}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              className="animate-safelight-pulse inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 12px var(--accent)" }}
            />
            <span className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
              {brand.availability}
            </span>
          </div>
        </div>

        {/* Main 12-Column Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kinetic Scroll-Split Typography & CTAs */}
          <div className="lg:col-span-7">
            <h1 className="hero-stagger-1 font-display leading-[0.86] uppercase tracking-tight">
              <span
                ref={firstWordRef}
                className="block will-change-transform text-[clamp(3.8rem,9.5vw,8rem)]"
              >
                {firstName}
              </span>
              {lastName && (
                <span
                  ref={lastWordRef}
                  className="text-outline block will-change-transform text-[clamp(3.8rem,9.5vw,8rem)] transition-colors duration-300 hover:text-[var(--accent)]"
                >
                  {lastName}
                </span>
              )}
            </h1>

            <p className="hero-stagger-2 font-editorial mt-6 text-2xl leading-snug sm:text-3xl lg:text-4xl">
              {brand.taglinePrimary}{" "}
              <span className="italic" style={{ color: "var(--accent)" }}>
                {brand.taglineAccent}
              </span>
            </p>

            <p className="hero-stagger-3 mt-5 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--fg-muted)" }}>
              {brand.heroBlurb}
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger-3 mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#frames"
                className="font-mono-tech group inline-flex items-center gap-2.5 border px-6 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--accent)",
                  borderColor: "var(--accent)",
                  color: "var(--accent-fg)",
                  boxShadow: "0 12px 34px -10px var(--accent-glow)",
                }}
              >
                <span>Inspect Contact Sheet</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#contact"
                className="font-mono-tech group inline-flex items-center gap-2 border px-6 py-3.5 text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-elevated)",
                }}
              >
                <Aperture className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" />
                <span>Start a Project</span>
              </Link>
            </div>

            {/* Compact Telemetry Grid */}
            <dl
              className="hero-stagger-4 mt-10 grid gap-4 border-t pt-6 sm:grid-cols-3"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  CURRENTLY
                </dt>
                <dd className="mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {brand.now}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  CORE STACK
                </dt>
                <dd className="font-mono-tech mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {brand.coreStack.join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  BASE
                </dt>
                <dd className="font-mono-tech mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {brand.location}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: 3D Tilt + Scroll-Parallax 35mm Manga Film Frame */}
          <div ref={frameWrapRef} className="hero-stagger-4 perspective-1000 will-change-transform lg:col-span-5">
            <div
              ref={tiltRef}
              onMouseMove={handleFrameMouseMove}
              onMouseLeave={handleFrameMouseLeave}
              className="group manga-panel overflow-hidden shadow-2xl transition-transform duration-300 ease-out"
              style={{ boxShadow: "0 28px 65px -24px var(--accent-glow)" }}
            >
              {/* Top Film Sprocket Edge */}
              <div className="sprocket-strip" aria-hidden="true" />

              {/* Frame Header Strip + Interactive Negative/Develop Toggle */}
              <div
                className="flex items-center justify-between border-b px-4 py-2"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  ◀ 01A · {isNegative ? "RAW NEGATIVE" : "DEVELOPED"}
                </span>
                <button
                  type="button"
                  onClick={() => setIsNegative((prev) => !prev)}
                  aria-pressed={isNegative}
                  className="font-mono-tech inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: "var(--border-strong)", color: "var(--fg-muted)" }}
                >
                  <Contrast className="h-3 w-3" />
                  <span>{isNegative ? "Develop" : "Invert"}</span>
                </button>
              </div>

              {/* Artwork Viewport */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <Image
                  src="/art/hero-centerpiece.jpg"
                  alt="Monochrome seinen manga centerpiece of a lone silhouetted figure in a trench coat on a rainy neo-Tokyo overpass"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={`darkroom-photo object-cover ${isNegative ? "negative-invert" : ""}`}
                />
                {/* Safelight Scan-Line Sweep on Hover */}
                <div
                  className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-16 opacity-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, var(--accent-glow) 50%, transparent 100%)",
                  }}
                />
                {/* Subtle Safelight Tint Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-15"
                  style={{ backgroundColor: "var(--art-tint)" }}
                />
                {/* Center Viewfinder Crosshair */}
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono-tech text-lg opacity-30 transition-opacity duration-300 group-hover:opacity-75"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                >
                  +
                </div>
                {/* Corner Registration Stamp */}
                <div
                  className="font-mono-tech absolute bottom-3 right-3 border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur-sm"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "rgba(11, 11, 14, 0.85)",
                    color: "#fff",
                  }}
                >
                  EXP 01A // {isNegative ? "NEG" : "PRINT"}
                </div>
              </div>

              {/* Bottom Film Sprocket Edge */}
              <div className="sprocket-strip" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Tilted Angled Dual-Speed 35mm Film Ribbon */}
      <div className="relative -mx-4 my-2 overflow-hidden py-3" aria-hidden="true">
        <div
          className="-rotate-1 border-y py-3 shadow-lg"
          style={{
            borderColor: "var(--accent)",
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          <div className="animate-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="font-mono-tech mx-6 inline-flex items-center gap-6 text-xs font-bold uppercase tracking-[0.22em]"
              >
                <span>{item}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
