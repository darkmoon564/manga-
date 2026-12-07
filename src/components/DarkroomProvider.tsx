"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { SafelightTheme } from "@/data/portfolio";

interface DarkroomContextValue {
  theme: SafelightTheme;
  setTheme: (theme: SafelightTheme) => void;
  motionEnabled: boolean;
  toggleMotion: () => void;
  xrayUnlocked: boolean;
  unlockXray: () => void;
  overdrive: boolean;
  toggleOverdrive: () => void;
}

const DarkroomContext = createContext<DarkroomContextValue | null>(null);

const PERSISTENT_THEMES: SafelightTheme[] = ["crimson", "amber", "silver", "proof"];

const WIPE_COLORS: Record<SafelightTheme, string> = {
  crimson: "#e63946",
  amber: "#f59e0b",
  silver: "#d4dce6",
  proof: "#f3efe6",
  xray: "#22d3ee",
};

export function DarkroomProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SafelightTheme>("crimson");
  const [motionEnabled, setMotionEnabled] = useState<boolean>(true);
  const [wipeColor, setWipeColor] = useState<string | null>(null);
  const [xrayUnlocked, setXrayUnlocked] = useState<boolean>(false);
  const [overdrive, setOverdrive] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("darkroom-theme") as SafelightTheme | null;
      if (savedTheme && PERSISTENT_THEMES.includes(savedTheme)) {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        setThemeState("crimson");
        document.documentElement.setAttribute("data-theme", "crimson");
        localStorage.removeItem("darkroom-xray");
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

  // Always keep <html> attributes strictly synced with React state
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, [motionEnabled]);

  useEffect(() => {
    if (overdrive) {
      document.documentElement.setAttribute("data-overdrive", "on");
    } else {
      document.documentElement.removeAttribute("data-overdrive");
    }
  }, [overdrive]);

  const setTheme = (next: SafelightTheme) => {
    if (next === theme) {
      document.documentElement.setAttribute("data-theme", next);
      return;
    }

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

    // Never persist the secret cyan "xray" theme across visits; reset to default crimson next visit
    if (next !== "xray") {
      try {
        localStorage.setItem("darkroom-theme", next);
      } catch {
        // ignore storage errors
      }
    }
  };

  const unlockXray = () => {
    setXrayUnlocked(true);
    setTheme("xray");
  };

  const toggleOverdrive = () => {
    setOverdrive((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute("data-overdrive", "on");
      } else {
        document.documentElement.removeAttribute("data-overdrive");
      }
      return next;
    });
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
    <DarkroomContext.Provider
      value={{
        theme,
        setTheme,
        motionEnabled,
        toggleMotion,
        xrayUnlocked,
        unlockXray,
        overdrive,
        toggleOverdrive,
      }}
    >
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
