"use client";

import React, { useEffect, useRef } from "react";
import { useDarkroom } from "./DarkroomProvider";

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  accent: boolean;
}

/**
 * Live 60fps darkroom atmosphere canvas:
 * Drifting safelight dust motes, subtle light-leak bokeh, and reactive scroll drift.
 */
export function DarkroomAtmosphere() {
  const { motionEnabled, theme } = useDarkroom();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const palette: Record<string, { primary: string; mote: string }> = {
      crimson: { primary: "230, 57, 70", mote: "244, 241, 234" },
      amber: { primary: "245, 158, 11", mote: "246, 239, 226" },
      silver: { primary: "226, 232, 240", mote: "242, 244, 247" },
      proof: { primary: "200, 29, 37", mote: "18, 18, 20" },
    };

    const colors = palette[theme] ?? palette.crimson;

    const count = Math.min(58, Math.max(28, Math.floor((width * height) / 28000)));
    const motes: DustMote[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.15 - Math.random() * 0.35,
      r: Math.random() * 2.1 + 0.6,
      alpha: Math.random() * 0.42 + 0.12,
      phase: Math.random() * Math.PI * 2,
      accent: i % 3 === 0,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      const curr = window.scrollY;
      scrollVelocity = Math.max(-24, Math.min(24, (curr - lastScrollY) * 0.18));
      lastScrollY = curr;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let frame = 0;
    const render = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      frame += 1;
      scrollVelocity *= 0.9;
      ctx.clearRect(0, 0, width, height);

      // Subtle drifting dust motes & safelight bokeh
      for (const m of motes) {
        m.x += m.vx + Math.sin(frame * 0.012 + m.phase) * 0.18;
        m.y += m.vy - scrollVelocity * (m.r * 0.12);

        if (m.y < -12) m.y = height + 12;
        if (m.y > height + 12) m.y = -12;
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(frame * 0.025 + m.phase);
        const a = m.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.accent ? colors.primary : colors.mote}, ${a.toFixed(3)})`;
        ctx.fill();

        if (m.accent && m.r > 1.7) {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 3.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${colors.primary}, ${(a * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Occasional subtle analog 35mm vertical film scratch shimmer
      if (frame % 18 === 0 && Math.random() > 0.55) {
        const sx = Math.random() * width;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
        ctx.strokeStyle = `rgba(${colors.mote}, 0.045)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [motionEnabled, theme]);

  if (!motionEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[30] h-full w-full"
    />
  );
}
