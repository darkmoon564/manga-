"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { SafelightTheme } from "@/data/portfolio";

interface DarkroomContextValue {
  theme: SafelightTheme;
  setTheme: (theme: SafelightTheme) => void;
  motionEnabled: boolean;
  toggleMotion: () => void;
}

const DarkroomContext = createContext<DarkroomContextValue | null>(null);

const VALID_THEMES: SafelightTheme[] = ["crimson", "amber", "silver", "proof"];

const WIPE_COLORS: Record<SafelightTheme, string> = {
  crimson: "#e63946",
  amber: "#f59e0b",
  silver: "#d4dce6",
  proof: "#f3efe6",
};

export function DarkroomProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SafelightTheme>("crimson");
  const [motionEnabled, setMotionEnabled] = useState<boolean>(true);
  const [wipeColor, setWipeColor] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("darkroom-theme") as SafelightTheme | null;
      if (savedTheme && VALID_THEMES.includes(savedTheme)) {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "crimson");
      }

      const savedMotion = localStorage.getItem("darkroom-motion");
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const shouldEnable = savedMotion ? savedMotion === "on" : !prefersReduced;
      setMotionEnabled(shouldEnable);
      document.documentElement.setAttribute("data-motion", shouldEnable ? "on" : "off");
    } catch {
      document.documentElement.setAttribute("data-theme", "crimson");
    }
  }, []);

  const setTheme = (next: SafelightTheme) => {
    if (next === theme) return;

    if (motionEnabled) {
      setWipeColor(WIPE_COLORS[next]);
      window.setTimeout(() => {
        setThemeState(next);
        document.documentElement.setAttribute("data-theme", next);
      }, 170);
      window.setTimeout(() => {
        setWipeColor(null);
      }, 540);
    } else {
      setThemeState(next);
      document.documentElement.setAttribute("data-theme", next);
    }

    try {
      localStorage.setItem("darkroom-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleMotion = () => {
    setMotionEnabled((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-motion", next ? "on" : "off");
      try {
        localStorage.setItem("darkroom-motion", next ? "on" : "off");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return (
    <DarkroomContext.Provider value={{ theme, setTheme, motionEnabled, toggleMotion }}>
      {children}
      {wipeColor && (
        <div
          aria-hidden="true"
          className="aperture-wipe pointer-events-none fixed inset-0 z-[95]"
          style={{ backgroundColor: wipeColor }}
        />
      )}
    </DarkroomContext.Provider>
  );
}

export function useDarkroom() {
  const ctx = useContext(DarkroomContext);
  if (!ctx) {
    throw new Error("useDarkroom must be used inside DarkroomProvider");
  }
  return ctx;
}
