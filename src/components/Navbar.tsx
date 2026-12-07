"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Pause } from "lucide-react";
import { PORTFOLIO, type SafelightTheme } from "@/data/portfolio";
import { useDarkroom } from "./DarkroomProvider";

const SAFELIGHTS: { id: SafelightTheme; label: string; swatch: string }[] = [
  { id: "crimson", label: "Crimson Safelight", swatch: "#e63946" },
  { id: "amber", label: "Kodak Amber", swatch: "#f59e0b" },
  { id: "silver", label: "Silver Gelatin", swatch: "#d4dce6" },
  { id: "proof", label: "Light Proof Paper", swatch: "#f3efe6" },
];

const NAV_LINKS = [
  { code: "01", label: "Frames", href: "/#frames" },
  { code: "02", label: "Archive", href: "/frames" },
  { code: "03", label: "Stack", href: "/#stack" },
  { code: "04", label: "Story", href: "/#story" },
  { code: "05", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const { theme, setTheme, motionEnabled, toggleMotion, xrayUnlocked, unlockXray } = useDarkroom();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flash, setFlash] = useState(false);

  const visibleSafelights = xrayUnlocked
    ? [...SAFELIGHTS, { id: "xray" as SafelightTheme, label: "X-Ray Negative (Secret)", swatch: "#22d3ee" }]
    : SAFELIGHTS;

  const handle35mmClick = () => {
    if (motionEnabled) {
      setFlash(true);
      window.setTimeout(() => setFlash(false), 540);
    }
    unlockXray();
    window.dispatchEvent(new CustomEvent("darkroom-secret-found", { detail: "xray" }));
  };

  return (
    <>
      {flash && (
        <div
          aria-hidden="true"
          className="light-leak-flash pointer-events-none fixed inset-0 z-[130] bg-white"
        />
      )}
      <header
        className="sticky top-0 z-50 border-b transition-colors"
        style={{
          backgroundColor: "var(--bg-header)",
          borderColor: "var(--border)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand / Film Roll Marker (Click 35MM once to trigger secret X-Ray theme) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handle35mmClick}
              title="35MM Canister"
              className="font-mono-tech inline-flex items-center justify-center border px-2 py-0.5 text-[11px] font-semibold tracking-widest uppercase transition-transform hover:scale-105 focus:outline-none"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
                backgroundColor: "var(--accent-soft)",
              }}
            >
              35MM
            </button>
            <Link
              href="/#opening"
              className="font-mono-tech text-sm font-medium tracking-tight transition-colors hover:text-[var(--accent)] focus:outline-none"
            >
              {PORTFOLIO.brand.handle}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono-tech group inline-flex items-center gap-1.5 text-xs tracking-wider uppercase transition-colors hover:opacity-100"
                style={{ color: "var(--fg-muted)" }}
              >
                <span style={{ color: "var(--accent)" }}>{item.code}</span>
                <span className="group-hover:text-[var(--fg)] transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Right Controls: Safelight Switcher + Motion Toggle */}
          <div className="hidden items-center gap-3 md:flex">
            <div
              className="flex items-center gap-1.5 border px-2.5 py-1.5"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
              role="group"
              aria-label="Safelight theme filter"
            >
              {visibleSafelights.map((s) => {
                const active = theme === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTheme(s.id)}
                    aria-label={s.label}
                    aria-pressed={active}
                    title={s.label}
                    className="h-4 w-4 rounded-full border transition-transform hover:scale-110 focus:outline-none focus:ring-2"
                    style={{
                      backgroundColor: s.swatch,
                      borderColor: active ? "var(--fg)" : "rgba(128,128,128,0.45)",
                      boxShadow: active ? "0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent)" : "none",
                    }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={!motionEnabled}
              className="font-mono-tech inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] uppercase tracking-wider transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-elevated)",
                color: "var(--fg-muted)",
              }}
            >
              {motionEnabled ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span>Motion On</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Motion Off</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open film roll menu"
            className="font-mono-tech inline-flex items-center gap-2 border px-3 py-1.5 text-xs uppercase tracking-wider md:hidden"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-elevated)",
            }}
          >
            <Menu className="h-4 w-4" />
            <span>Roll</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:hidden"
          style={{ backgroundColor: "var(--bg)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Film roll navigation"
        >
          <div>
            <div
              className="flex items-center justify-between border-b pb-4"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                {PORTFOLIO.brand.rollLabel}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="border p-2"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-baseline gap-4 border-b pb-3"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="font-mono-tech text-xs" style={{ color: "var(--accent)" }}>
                    {item.code}A
                  </span>
                  <span className="font-display text-3xl uppercase tracking-wide">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t pt-5" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                Safelight Filter
              </span>
              <div className="flex items-center gap-2.5">
                {visibleSafelights.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTheme(s.id)}
                    aria-label={s.label}
                    aria-pressed={theme === s.id}
                    className="h-6 w-6 rounded-full border"
                    style={{
                      backgroundColor: s.swatch,
                      borderColor: theme === s.id ? "var(--fg)" : "rgba(128,128,128,0.45)",
                      boxShadow: theme === s.id ? "0 0 0 2px var(--bg), 0 0 0 4px var(--accent)" : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={!motionEnabled}
              className="font-mono-tech flex w-full items-center justify-center gap-2 border py-2.5 text-xs uppercase tracking-wider"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              {motionEnabled ? "Motion: On (Tap to Disable)" : "Motion: Off (Tap to Enable)"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
