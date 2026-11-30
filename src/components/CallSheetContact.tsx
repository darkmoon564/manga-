"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Copy, Check, Send, ArrowUpRight, Mail } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { DarkroomReveal } from "./DarkroomReveal";

const SCOPES = ["Full-Stack Build", "Creative Frontend", "AI / Realtime", "2-Week MVP", "Full-Time Role"];

export function CallSheetContact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState(SCOPES[0]);
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // fallback: no-op
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      {/* 3AM Rainy Tokyo Skyline Manga Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/art/manga-contact-city.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.14] grayscale contrast-125"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--bg) 0%, transparent 22%, transparent 78%, var(--bg) 100%)",
          }}
        />
      </div>
      <div className="safelight-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Dispatch & Socials */}
          <DarkroomReveal variant="slide-up" className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-kanji text-sm font-bold" style={{ color: "var(--accent)" }}>
                第五章
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
                CALL SHEET // START NEXT ROLL
              </span>
            </div>

            <h2 className="font-display mt-3 text-4xl uppercase tracking-wide sm:text-6xl">
              LET&apos;S DEVELOP YOUR NEXT BUILD.
            </h2>

            <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Have a product idea, a freelance sprint, or a full-time engineering role? Drop a brief
              on the call sheet or write directly—I reply within 24 hours.
            </p>

            {/* Clean Direct Email Card (No awkward mid-address wrapping) */}
            <div className="manga-panel mt-8 p-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                DIRECT DISPATCH
              </p>
              <p className="font-mono-tech mt-2 break-all text-lg font-semibold sm:text-xl">
                {PORTFOLIO.brand.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="font-mono-tech inline-flex items-center gap-2 border px-4 py-2 text-xs uppercase tracking-wider transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PORTFOLIO.brand.email}?subject=Project%20Inquiry`}
                  className="font-mono-tech inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Mail</span>
                </a>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {PORTFOLIO.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border p-3.5 transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
                >
                  <div>
                    <p className="text-sm font-semibold">{soc.label}</p>
                    <p className="font-mono-tech text-[11px]" style={{ color: "var(--fg-muted)" }}>
                      {soc.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
                </a>
              ))}
            </div>
          </DarkroomReveal>

          {/* Right Column: Inline Project Brief Form */}
          <DarkroomReveal variant="expose" delayMs={110} className="lg:col-span-7">
            <div className="manga-panel viewfinder-card p-6 sm:p-8">
              <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border)" }}>
                <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  PROJECT BRIEF // INLINE DISPATCH
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: "var(--fg-subtle)" }}>
                  ROLL 02 READY
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <span
                    className="font-mono-tech inline-block border px-3 py-1 text-xs font-bold uppercase tracking-widest"
                    style={{
                      borderColor: "var(--accent)",
                      color: "var(--accent)",
                      backgroundColor: "var(--accent-soft)",
                    }}
                  >
                    EXPOSURE LOGGED
                  </span>
                  <h3 className="font-display mt-4 text-3xl uppercase tracking-wide">
                    BRIEF RECEIVED, {name.toUpperCase()}.
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    Your {scope.toLowerCase()} note is ready. Wire this form to Formspree, Resend, or
                    a Next.js Server Action to receive live submissions—or send directly via email.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${PORTFOLIO.brand.email}?subject=${encodeURIComponent(
                        `[${scope}] Inquiry from ${name}`
                      )}&body=${encodeURIComponent(brief)}`}
                      className="font-mono-tech inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: "var(--accent)",
                        borderColor: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send via Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setBrief("");
                      }}
                      className="font-mono-tech border px-5 py-2.5 text-xs uppercase tracking-wider"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="font-mono-tech block text-[11px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-2 w-full border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          backgroundColor: "var(--bg-elevated)",
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="font-mono-tech block text-[11px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@studio.com"
                        className="mt-2 w-full border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                        style={{
                          borderColor: "var(--border-strong)",
                          backgroundColor: "var(--bg-elevated)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <span className="font-mono-tech block text-[11px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                      Project Scope
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SCOPES.map((s) => {
                        const active = scope === s;
                        return (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setScope(s)}
                            aria-pressed={active}
                            className="font-mono-tech border px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors"
                            style={{
                              borderColor: active ? "var(--accent)" : "var(--border)",
                              backgroundColor: active ? "var(--accent-soft)" : "var(--bg-elevated)",
                              color: active ? "var(--accent)" : "var(--fg-muted)",
                            }}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="font-mono-tech block text-[11px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
                      Project Brief / Timeline *
                    </label>
                    <textarea
                      id="contact-brief"
                      required
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell me what you're building, target launch window, and any links..."
                      className="mt-2 w-full border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--bg-elevated)",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="font-mono-tech inline-flex w-full items-center justify-center gap-2 border px-6 py-3.5 text-xs font-semibold uppercase tracking-widest transition-transform hover:-translate-y-0.5 sm:w-auto"
                    style={{
                      backgroundColor: "var(--accent)",
                      borderColor: "var(--accent)",
                      color: "var(--accent-fg)",
                    }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Log Exposure &amp; Send Brief</span>
                  </button>
                </form>
              )}
            </div>
          </DarkroomReveal>
        </div>
      </div>
    </section>
  );
}
