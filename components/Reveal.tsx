"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "wipe";

interface RevealProps {
  children: ReactNode;
  /** Extra classes, e.g. grid placement. */
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  /**
   * Entrance style:
   * "up" lifts in, "left"/"right" slide from the side, "scale" grows in,
   * "wipe" is a HUD-style horizontal reveal.
   */
  variant?: RevealVariant;
  /** Reveal only the first time it enters the viewport (default). Set false to replay. */
  once?: boolean;
}

/**
 * Scroll-triggered entrance wrapper (IntersectionObserver, GPU-friendly transforms).
 * Styling lives in globals.css (.reveal, .reveal--*, .is-visible).
 * Reduced-motion users get the content immediately, with no movement.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}