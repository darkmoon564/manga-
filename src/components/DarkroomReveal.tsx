"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDarkroom } from "./DarkroomProvider";

type RevealVariant = "expose" | "slide-up" | "shutter" | "stamp";

interface DarkroomRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

/**
 * Scroll-triggered darkroom reveal with IntersectionObserver + scroll fallback
 * so no block can ever remain hidden during fast scrolling or with Motion Off.
 */
export function DarkroomReveal({
  children,
  variant = "slide-up",
  delayMs = 0,
  className = "",
}: DarkroomRevealProps) {
  const { motionEnabled } = useDarkroom();
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!motionEnabled) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const checkPosition = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "40px 0px -10px 0px" }
    );

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [motionEnabled]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-visible={revealed || !motionEnabled ? "true" : "false"}
      style={{ transitionDelay: revealed && motionEnabled ? `${delayMs}ms` : "0ms" }}
      className={`darkroom-reveal min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}
