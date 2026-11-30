import React from "react";

interface ProjectVisualProps {
  slug: string;
  compact?: boolean;
}

/**
 * Bespoke, theme-reactive darkroom UI & architecture visuals tailored to each
 * of Ashit's 6 real projects (replaces repeated stock images on cards & case studies).
 */
export function ProjectVisual({ slug, compact = false }: ProjectVisualProps) {
  const pad = compact ? "p-3.5" : "p-6 sm:p-8";

  switch (slug) {
    /* 01A — TRUTHTRACE AI: Multimodal Video Forensics & Deepfake Scanner */
    case "truthtrace-ai":
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-35" />

          {/* Top Forensic HUD Bar */}
          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              ● LIVE SSE // FORENSIC TRACE
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              RESNEXT-101 · C2PA · DHASH
            </span>
          </div>

          {/* Keyframe Filmstrip Grid */}
          <div className="relative my-3 grid grid-cols-4 gap-2">
            {[
              { id: "F00", tag: "OCR OK", alert: false },
              { id: "F14", tag: "REUSE", alert: true },
              { id: "F29", tag: "C2PA ✕", alert: true },
              { id: "F42", tag: "FACE 0.91", alert: false },
            ].map((kf) => (
              <div
                key={kf.id}
                className="relative flex aspect-[4/3] flex-col justify-between border p-1.5"
                style={{
                  borderColor: kf.alert ? "var(--accent)" : "var(--border-strong)",
                  backgroundColor: kf.alert ? "var(--accent-soft)" : "var(--bg-elevated)",
                }}
              >
                <span className="font-mono-tech text-[8px]" style={{ color: "var(--fg-muted)" }}>
                  {kf.id}
                </span>
                <div className="my-auto flex items-center justify-center">
                  <div
                    className="h-5 w-5 border border-dashed"
                    style={{ borderColor: kf.alert ? "var(--accent)" : "var(--border-strong)" }}
                  />
                </div>
                <span
                  className="font-mono-tech truncate text-[8px] font-bold"
                  style={{ color: kf.alert ? "var(--accent)" : "var(--fg)" }}
                >
                  {kf.tag}
                </span>
              </div>
            ))}
          </div>

          {/* Verdict Footer Bar */}
          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--accent)", backgroundColor: "var(--accent-soft)" }}
          >
            <span className="font-mono-tech text-[9px] font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              VERDICT: MISLEADING CONTEXT
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg)" }}>
              6 SIGNALS VERIFIED
            </span>
          </div>
        </div>
      );

    /* 02A — CONTEXT LAYER & RAILSOS: Neo4j Knowledge Graph + 6 AI Genies */
    case "enterprise-context-layer":
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" />

          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              NEO4J KG // RAILSOS GATE
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              eTOM · APQC · SHA-256
            </span>
          </div>

          {/* Graph Schematic */}
          <div className="relative my-2 flex flex-1 items-center justify-between gap-3">
            {/* Left: Context Fabric Core */}
            <div
              className="flex flex-col items-center justify-center border-2 px-3 py-3 text-center"
              style={{ borderColor: "var(--accent)", backgroundColor: "var(--accent-soft)" }}
            >
              <span className="font-mono-tech text-[9px] font-bold uppercase" style={{ color: "var(--accent)" }}>
                CONTEXT
              </span>
              <span className="font-mono-tech text-[9px] font-bold uppercase">FABRIC</span>
              <span className="font-mono-tech mt-1 text-[8px]" style={{ color: "var(--fg-muted)" }}>
                IoT + Policy
              </span>
            </div>

            {/* Connecting Line */}
            <div className="h-[1.5px] flex-1 border-t border-dashed" style={{ borderColor: "var(--accent)" }} />

            {/* Right: 6 Autonomous Genie Microservices */}
            <div className="grid grid-cols-2 gap-1.5">
              {["Battery", "Warranty", "Parts", "Zoho Mail", "Voice AI", "EarnMore"].map((g) => (
                <div
                  key={g}
                  className="font-mono-tech border px-2 py-1 text-[8px] uppercase tracking-wider"
                  style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
                >
                  <span style={{ color: "var(--accent)" }}>●</span> {g}
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
          >
            <span className="font-mono-tech text-[9px] uppercase tracking-wider" style={{ color: "var(--fg-muted)" }}>
              PRE-ACTION ENFORCEMENT
            </span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: "var(--accent)" }}>
              GATE: PASS ✓
            </span>
          </div>
        </div>
      );

    /* 03A — EVOFINANCE: Self-Evolving Prompt Fitness Curve + Critic Agent */
    case "evofinance":
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" />

          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              EVOLUTION LOOP // 49 BENCHMARKS
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              A2A JSON-RPC 2.0
            </span>
          </div>

          {/* SVG Prompt Mutation Curve */}
          <div className="relative my-2 flex flex-1 items-end gap-2 pt-2">
            {[
              { v: "v1.0", h: "38%", ok: false },
              { v: "v1.4", h: "52%", ok: false },
              { v: "v2.1", h: "46%", ok: false },
              { v: "v2.8", h: "71%", ok: true },
              { v: "v3.5", h: "84%", ok: true },
              { v: "v4.2", h: "96%", ok: true },
            ].map((bar) => (
              <div key={bar.v} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className="w-full border transition-all"
                  style={{
                    height: bar.h,
                    borderColor: bar.ok ? "var(--accent)" : "var(--border-strong)",
                    backgroundColor: bar.ok ? "var(--accent-soft)" : "var(--bg-elevated)",
                  }}
                />
                <span className="font-mono-tech text-[8px]" style={{ color: bar.ok ? "var(--accent)" : "var(--fg-subtle)" }}>
                  {bar.v}
                </span>
              </div>
            ))}
          </div>

          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
          >
            <span className="font-mono-tech text-[9px] uppercase" style={{ color: "var(--fg-muted)" }}>
              CRITIC AGENT · 9 EVAL AXES
            </span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: "var(--accent)" }}>
              PROMOTED v4.2 ↑
            </span>
          </div>
        </div>
      );

    /* 04A — PROCTORING AI: YOLOv11 + 468-Landmark 3D Gaze HUD */
    case "proctoring-ai":
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" />

          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              CAM 01 // YOLOV11 + 468 MESH
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              16KHZ AUDIO DSP
            </span>
          </div>

          {/* Reticle + Gaze Vector + Audio Bars */}
          <div className="relative my-2 grid flex-1 grid-cols-12 items-center gap-3">
            {/* Wireframe Face Box */}
            <div
              className="col-span-7 flex h-full flex-col items-center justify-center border border-dashed p-2"
              style={{ borderColor: "var(--accent)", backgroundColor: "var(--bg-elevated)" }}
            >
              <svg viewBox="0 0 120 72" className="h-16 w-full" aria-hidden="true">
                <ellipse cx="60" cy="36" rx="22" ry="27" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
                <line x1="60" y1="6" x2="60" y2="66" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 2" />
                <line x1="30" y1="34" x2="90" y2="34" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 2" />
                <circle cx="51" cy="31" r="2.2" fill="var(--accent)" />
                <circle cx="69" cy="31" r="2.2" fill="var(--accent)" />
                <rect x="88" y="42" width="24" height="22" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
              </svg>
              <span className="font-mono-tech text-[8px] uppercase" style={{ color: "var(--accent)" }}>
                YAW +2.4° · PITCH -1.1°
              </span>
            </div>

            {/* Right Telemetry Stack */}
            <div className="col-span-5 flex flex-col gap-1.5">
              <div className="border p-1.5" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}>
                <p className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                  RISK SCORE
                </p>
                <p className="font-display text-xl leading-none" style={{ color: "var(--accent)" }}>
                  14 / 100
                </p>
              </div>
              <div className="border p-1.5" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
                <p className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                  AUDIO SPECTRUM
                </p>
                <div className="mt-1 flex items-end gap-0.5 h-3">
                  {[40, 75, 55, 90, 35, 60, 45, 30].map((v, i) => (
                    <span
                      key={i}
                      className="flex-1"
                      style={{ height: `${v}%`, backgroundColor: i === 3 ? "var(--accent)" : "var(--fg-muted)" }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
          >
            <span className="font-mono-tech text-[9px] uppercase" style={{ color: "var(--fg-muted)" }}>
              TEMPORAL STATE: SMOOTHED
            </span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: "var(--accent)" }}>
              THREAD-SAFE
            </span>
          </div>
        </div>
      );

    /* 05A — HYBRID DOC ENGINE (D:\docs4): Docling/Marker + Confidence Gate + Anomaly */
    case "hybrid-doc-engine":
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" />

          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              DOCLING / MARKER // CONF GATE
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              THRESHOLD 0.75
            </span>
          </div>

          {/* 3-Stage Pipeline Flow */}
          <div className="relative my-2 grid flex-1 grid-cols-3 items-center gap-2">
            <div className="flex h-full flex-col justify-between border p-2" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}>
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                01 PDF
              </span>
              <div className="space-y-1 my-auto">
                <div className="h-1.5 w-full" style={{ backgroundColor: "var(--border-strong)" }} />
                <div className="h-1.5 w-4/5" style={{ backgroundColor: "var(--border-strong)" }} />
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <div className="h-3 border" style={{ borderColor: "var(--border-strong)" }} />
                  <div className="h-3 border" style={{ borderColor: "var(--border-strong)" }} />
                </div>
              </div>
              <span className="font-mono-tech text-[8px]">100 PAGES</span>
            </div>

            <div className="flex h-full flex-col justify-between border p-2" style={{ borderColor: "var(--accent)", backgroundColor: "var(--accent-soft)" }}>
              <span className="font-mono-tech text-[8px] font-bold" style={{ color: "var(--accent)" }}>
                02 FALLBACK
              </span>
              <div className="my-auto text-center">
                <p className="font-mono-tech text-xs font-bold" style={{ color: "var(--accent)" }}>
                  0.71 &lt; 0.75
                </p>
                <p className="font-mono-tech mt-0.5 text-[8px]">GPT-4o VISION</p>
              </div>
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--accent)" }}>
                RE-EXTRACTED
              </span>
            </div>

            <div className="flex h-full flex-col justify-between border p-2" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}>
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                03 JSON
              </span>
              <div className="my-auto font-mono-tech text-[8px] leading-tight" style={{ color: "var(--fg-muted)" }}>
                {`{ rules: 42,`}<br />
                {`  anomalies: 3 }`}
              </div>
              <span className="font-mono-tech text-[8px] font-bold" style={{ color: "var(--accent)" }}>
                AUDITED ✓
              </span>
            </div>
          </div>

          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
          >
            <span className="font-mono-tech text-[9px] uppercase" style={{ color: "var(--fg-muted)" }}>
              FASTAPI + GRADIO WORKBENCH
            </span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: "var(--accent)" }}>
              MD → JSON
            </span>
          </div>
        </div>
      );

    /* 06A — FATHOM AI PLATFORM: Live Meeting Intelligence SaaS HUD */
    default:
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="halftone-bg pointer-events-none absolute inset-0 opacity-30" />

          <div className="relative flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              ● REC 42:18 // FATHOM SAAS
            </span>
            <span className="font-mono-tech text-[9px]" style={{ color: "var(--fg-muted)" }}>
              REACT 19 · THREE.JS
            </span>
          </div>

          {/* Split Meeting + AI Summary */}
          <div className="relative my-2 grid flex-1 grid-cols-12 gap-2">
            <div
              className="col-span-6 flex flex-col justify-between border p-2"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                LIVE WAVEFORM
              </span>
              <div className="my-auto flex h-10 items-center justify-center gap-1">
                {[30, 65, 95, 50, 80, 100, 45, 70, 35, 60].map((h, i) => (
                  <span
                    key={i}
                    className="w-1"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i % 3 === 0 ? "var(--accent)" : "var(--fg-muted)",
                    }}
                  />
                ))}
              </div>
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--accent)" }}>
                SUPABASE SYNC
              </span>
            </div>

            <div
              className="col-span-6 flex flex-col justify-between border p-2"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
            >
              <span className="font-mono-tech text-[8px] font-bold" style={{ color: "var(--accent)" }}>
                AI ACTION ITEMS
              </span>
              <div className="my-auto space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="h-1.5 flex-1" style={{ backgroundColor: "var(--border-strong)" }} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="h-1.5 w-4/5" style={{ backgroundColor: "var(--border-strong)" }} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="h-1.5 w-3/4" style={{ backgroundColor: "var(--border-strong)" }} />
                </div>
              </div>
              <span className="font-mono-tech text-[8px]" style={{ color: "var(--fg-subtle)" }}>
                LIVE ON VERCEL
              </span>
            </div>
          </div>

          <div
            className="relative flex items-center justify-between border px-2.5 py-1.5"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)" }}
          >
            <span className="font-mono-tech text-[9px] uppercase" style={{ color: "var(--fg-muted)" }}>
              GOOGLE IDENTITY + POSTGRES
            </span>
            <span className="font-mono-tech text-[9px] font-bold" style={{ color: "var(--accent)" }}>
              DEPLOYED ↗
            </span>
          </div>
        </div>
      );
  }
}
