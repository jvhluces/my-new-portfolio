"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode, TouchEvent } from "react";

export type SpotlightTone = "hero" | "default";

interface SpotlightSectionProps {
  id: string;
  /** "hero": deep black spotlight (for the crimson hero). "default": soft light-black for dark sections. */
  tone?: SpotlightTone;
  className?: string;
  /** id of the heading that labels this section (aria-labelledby). */
  labelledBy?: string;
  /** Spotlight radius in px. */
  radius?: number;
  children: ReactNode;
}

interface Vec2 {
  x: number;
  y: number;
}

interface SpotMotion {
  x: number;
  y: number;
  r: number;
}

/** Smoothing factor for the spotlight's x, y and radius (higher = snappier). */
const LERP = 0.13;

/** Browsers fire emulated mouse events right after a touch; ignore them for this long. */
const GHOST_MOUSE_WINDOW_MS = 700;

/** How long the spotlight lingers after a finger lifts. */
const TOUCH_LINGER_MS = 700;

const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * t;

/**
 * A <section> whose background reacts to the cursor: wherever you point inside it,
 * a soft dark spotlight follows (black in the hero, light-black elsewhere).
 * The spotlight sits BEHIND the content, so text and the portrait stay fully readable.
 * Position and radius are smoothed in a requestAnimationFrame loop and written straight
 * to CSS variables, so moving the cursor never triggers React re-renders.
 */
export default function SpotlightSection({
  id,
  tone = "default",
  className = "",
  labelledBy,
  radius,
  children,
}: SpotlightSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lingerTimerRef = useRef<number | null>(null);
  const lastTouchAtRef = useRef<number>(0);
  const lastClientRef = useRef<Vec2 | null>(null);
  const reducedMotionRef = useRef<boolean>(false);
  const current = useRef<SpotMotion>({ x: 0, y: 0, r: 0 });
  const target = useRef<SpotMotion>({ x: 0, y: 0, r: 0 });

  const [active, setActive] = useState<boolean>(false);

  const spotRadius = radius ?? (tone === "hero" ? 300 : 280);

  const paint = useCallback((): void => {
    const layer = layerRef.current;
    if (!layer) return;
    const c = current.current;
    layer.style.setProperty("--spot-x", `${c.x.toFixed(1)}px`);
    layer.style.setProperty("--spot-y", `${c.y.toFixed(1)}px`);
    layer.style.setProperty("--spot-r", `${Math.max(c.r, 0.1).toFixed(1)}px`);
  }, []);

  const startLoop = useCallback((): void => {
    if (rafRef.current !== null) return;

    const step = (): void => {
      const c = current.current;
      const t = target.current;
      const instant = reducedMotionRef.current;

      c.x = instant ? t.x : lerp(c.x, t.x, LERP);
      c.y = instant ? t.y : lerp(c.y, t.y, LERP);
      c.r = instant ? t.r : lerp(c.r, t.r, LERP);
      paint();

      const settled =
        Math.abs(c.x - t.x) < 0.2 &&
        Math.abs(c.y - t.y) < 0.2 &&
        Math.abs(c.r - t.r) < 0.3;

      if (settled) {
        c.x = t.x;
        c.y = t.y;
        c.r = t.r;
        paint();
        rafRef.current = null;
        return;
      }
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [paint]);

  const clearLinger = useCallback((): void => {
    if (lingerTimerRef.current !== null) {
      window.clearTimeout(lingerTimerRef.current);
      lingerTimerRef.current = null;
    }
  }, []);

  /** Convert viewport coordinates into section-local coordinates. */
  const aimAt = useCallback(
    (clientX: number, clientY: number): void => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      lastClientRef.current = { x: clientX, y: clientY };
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      // First contact: start at the pointer so the spotlight grows in place instead of sweeping in.
      if (current.current.r < 1) {
        current.current.x = x;
        current.current.y = y;
      }
      target.current.x = x;
      target.current.y = y;
      target.current.r = spotRadius;
      startLoop();
    },
    [spotRadius, startLoop],
  );

  const release = useCallback((): void => {
    lastClientRef.current = null;
    target.current.r = 0;
    setActive(false);
    startLoop();
  }, [startLoop]);

  const isGhostMouse = (): boolean =>
    Date.now() - lastTouchAtRef.current < GHOST_MOUSE_WINDOW_MS;

  /* ------------------------------ Mouse handlers ----------------------------- */

  const handleMouseEnter = (e: MouseEvent<HTMLElement>): void => {
    if (isGhostMouse()) return;
    clearLinger();
    setActive(true);
    aimAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>): void => {
    if (isGhostMouse()) return;
    aimAt(e.clientX, e.clientY);
  };

  const handleMouseLeave = (): void => {
    if (isGhostMouse()) return;
    release();
  };

  /* ------------------------------ Touch handlers ----------------------------- */

  const handleTouchStart = (e: TouchEvent<HTMLElement>): void => {
    const touch = e.touches[0];
    if (!touch) return;
    lastTouchAtRef.current = Date.now();
    clearLinger();
    setActive(true);
    aimAt(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>): void => {
    const touch = e.touches[0];
    if (!touch) return;
    lastTouchAtRef.current = Date.now();
    aimAt(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (): void => {
    lastTouchAtRef.current = Date.now();
    clearLinger();
    lingerTimerRef.current = window.setTimeout(release, TOUCH_LINGER_MS);
  };

  /* -------------------------------- Lifecycle -------------------------------- */

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = query.matches;
    const onChange = (event: MediaQueryListEvent): void => {
      reducedMotionRef.current = event.matches;
    };
    query.addEventListener("change", onChange);

    return () => {
      query.removeEventListener("change", onChange);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (lingerTimerRef.current !== null) window.clearTimeout(lingerTimerRef.current);
    };
  }, []);

  // While the spotlight is on, keep it under a still pointer when the page scrolls.
  useEffect(() => {
    if (!active) return;
    const onScroll = (): void => {
      const last = lastClientRef.current;
      if (last) aimAt(last.x, last.y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active, aimAt]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`spot-section ${className}`.trim()}
      data-tone={tone}
      aria-labelledby={labelledBy}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        ref={layerRef}
        className={`spot ${active ? "is-active" : ""}`}
        aria-hidden="true"
      />
      {children}
    </section>
  );
}