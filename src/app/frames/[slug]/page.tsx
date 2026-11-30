import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Code2 } from "lucide-react";
import { PORTFOLIO, getFrameBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return PORTFOLIO.frames.map((frame) => ({ slug: frame.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const frame = getFrameBySlug(slug);
  if (!frame) return { title: "Frame Not Found" };
  return {
    title: `${frame.frameCode} ${frame.title} — ${PORTFOLIO.brand.name}`,
    description: frame.summary,
  };
}

export default async function FrameCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const frame = getFrameBySlug(slug);

  if (!frame) {
    notFound();
  }

  const currentIdx = PORTFOLIO.frames.findIndex((f) => f.slug === frame.slug);
  const nextFrame = PORTFOLIO.frames[(currentIdx + 1) % PORTFOLIO.frames.length];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Back Nav */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/frames"
          className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-widest transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--fg-muted)" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Frames</span>
        </Link>

        <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          EXPOSURE {frame.frameCode} // [{frame.kanjiIndex}]
        </span>
      </div>

      {/* Header */}
      <header className="mt-8 border-b pb-8" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
            {frame.year} · {frame.status}
          </span>
          {frame.badge && (
            <span
              className="font-mono-tech border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
              style={{
                borderColor: "var(--accent)",
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              {frame.badge}
            </span>
          )}
        </div>

        <h1 className="font-display mt-3 text-5xl uppercase tracking-wide sm:text-7xl">
          {frame.title}
        </h1>
        <p className="font-editorial mt-3 text-2xl sm:text-3xl" style={{ color: "var(--fg-muted)" }}>
          {frame.subtitle}
        </p>

        {/* Metadata Grid */}
        <dl className="mt-8 grid gap-4 border-t pt-6 sm:grid-cols-4" style={{ borderColor: "var(--border)" }}>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              ROLE
            </dt>
            <dd className="mt-1 text-sm">{frame.role}</dd>
          </div>
          {frame.metrics.map((m) => (
            <div key={m.label}>
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                {m.label}
              </dt>
              <dd className="font-mono-tech mt-1 text-sm font-bold">{m.value}</dd>
            </div>
          ))}
        </dl>

        {/* External CTAs */}
        <div className="mt-6 flex flex-wrap gap-3">
          {frame.liveUrl && (
            <a
              href={frame.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--accent)",
                borderColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              <span>Open Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {frame.repoUrl && (
            <a
              href={frame.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center gap-2 border px-5 py-2.5 text-xs uppercase tracking-wider transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Read Source</span>
            </a>
          )}
        </div>
      </header>

      {/* Hero Manga Panel Frame */}
      <div className="manga-panel mt-10 overflow-hidden">
        <div className="sprocket-strip" aria-hidden="true" />
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          <Image
            src={frame.aspectArt}
            alt={`${frame.title} — bespoke manga panel illustration`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover grayscale contrast-115"
          />
        </div>
        <div className="sprocket-strip" aria-hidden="true" />
      </div>

      {/* Problem & Solution Split */}
      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="manga-panel p-6">
          <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            01 // THE PROBLEM
          </p>
          <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {frame.problem}
          </p>
        </div>

        <div className="manga-panel p-6">
          <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            02 // THE ARCHITECTURE
          </p>
          <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {frame.solution}
          </p>
        </div>
      </section>

      {/* Pipeline Steps */}
      <section className="mt-12">
        <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          03 // DEVELOPING PIPELINE
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {frame.pipeline.map((p) => (
            <div
              key={p.step}
              className="border p-5"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              <span className="font-mono-tech text-xs font-bold" style={{ color: "var(--accent)" }}>
                STEP {p.step}
              </span>
              <h2 className="mt-1.5 text-lg font-bold">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Outcome & Stack */}
      <section className="manga-panel mt-12 p-6 sm:p-8">
        <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          04 // FINAL PRINT &amp; OUTCOME
        </p>
        <p className="font-editorial mt-3 text-2xl leading-snug sm:text-3xl">
          {frame.outcome}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: "var(--border)" }}>
          {frame.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech border px-3 py-1 text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Next Frame Pagination */}
      {nextFrame && (
        <nav
          aria-label="Next frame"
          className="mt-14 border-t pt-8"
          style={{ borderColor: "var(--border)" }}
        >
          <Link
            href={`/frames/${nextFrame.slug}`}
            className="group manga-panel flex items-center justify-between gap-6 p-6 transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                NEXT EXPOSURE // {nextFrame.frameCode}
              </p>
              <p className="font-display mt-1 text-3xl uppercase tracking-wide group-hover:text-[var(--accent)] transition-colors sm:text-4xl">
                {nextFrame.title}
              </p>
              <p className="font-mono-tech mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
                {nextFrame.subtitle}
              </p>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: "var(--accent)" }} />
          </Link>
        </nav>
      )}
    </article>
  );
}
