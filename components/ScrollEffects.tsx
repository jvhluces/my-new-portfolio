"use client";

import { useEffect } from "react";

/**
 * Renders the top scroll-progress bar and publishes two CSS variables on <html>:
 *   --scroll-progress  0 → 1 (how far down the page you are)
 *   --scroll-y         scroll offset in px, used for gentle parallax on ambient HUD accents
 * Updates run inside requestAnimationFrame, so scrolling never causes React re-renders.
 * With prefers-reduced-motion the parallax offset stays at 0.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const update = (): void => {
      frame = null;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--scroll-y", reduced.matches ? "0px" : `${window.scrollY.toFixed(0)}px`);
    };

    const schedule = (): void => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}