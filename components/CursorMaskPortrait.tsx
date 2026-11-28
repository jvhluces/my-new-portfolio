"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, SyntheticEvent, TouchEvent } from "react";

const FIRST_PORTRAIT_SRC = "/profile.png";
const SECOND_PORTRAIT_SRC = "/profile2.png";

/**
 * Fine-tune how the SECOND portrait lines up with the first.
 * Both pictures are drawn at the same height on the same bottom line. If the second
 * figure still looks a little smaller or shifted, adjust these:
 *   scale  → 1 = same size, 1.05 = 5% bigger, 0.95 = 5% smaller
 *   shiftX → % of the image width  (positive moves it right)
 *   shiftY → % of the image height (positive moves it down)
 */
const SECOND_PORTRAIT_ALIGN = { scale: 1, shiftX: 0, shiftY: 0 } as const;

/** How much of the second image's edges dissolve, in % (0 = none). Hides any box edge. */
const EDGE_FEATHER_PERCENT = 12;

/** Spotlight radius in px (larger on desktop screens). */
const RADIUS_DEFAULT = 125;
const RADIUS_LARGE = 145;
const LARGE_SCREEN_MIN_WIDTH = 1024;

/** One smoothing factor for x, y and radius (higher = snappier). */
const LERP = 0.13;

/** Browsers fire emulated mouse events right after a touch; ignore them for this long. */
const GHOST_MOUSE_WINDOW_MS = 700;

interface Vec2 {
  x: number;
  y: number;
}

interface MaskMotion {
  x: number;
  y: number;
  radius: number;
}

interface PortraitRatios {
  /** Natural width / height of each image, read once they load. */
  first: number;
  second: number;
}

interface CursorMaskPortraitProps {
  firstSrc?: string;
  secondSrc?: string;
  firstAlt?: string;
  secondAlt?: string;
  /** Where the soft edge of the spotlight begins, as a percentage of its radius. */
  feather?: number;
  /** "feather": regular photo, every edge fades. */
  blend?: "feather" | "cutout";
}

const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * t;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export default function CursorMaskPortrait({
  firstSrc = FIRST_PORTRAIT_SRC,
  secondSrc = SECOND_PORTRAIT_SRC,
  firstAlt = "Portrait of Janine Luces",
  secondAlt = "Second portrait of Janine Luces, revealed under the cursor",
  feather = 45,
  blend = "cutout",
}: CursorMaskPortraitProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<Vec2 | null>(null);
  const lastTouchAtRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);
  const hoveringRef = useRef<boolean>(false);
  const pinnedRef = useRef<boolean>(false);

  // Smoothed values (painted) and targets (eased toward). Kept in refs so the
  // animation loop never triggers React re-renders.
  const current = useRef<MaskMotion>({ x: 0, y: 0, radius: 0 });
  const target = useRef<MaskMotion>({ x: 0, y: 0, radius: 0 });

  const [isActive, setIsActive] = useState<boolean>(false);
  const [pinned, setPinned] = useState<boolean>(false);
  const [ratios, setRatios] = useState<PortraitRatios>({ first: 0.8, second: 0.8 });

  const baseRadius = useCallback((): number => {
    return window.innerWidth >= LARGE_SCREEN_MIN_WIDTH ? RADIUS_LARGE : RADIUS_DEFAULT;
  }, []);

  /** Radius that covers the whole portrait (used by the pinned/toggle state). */
  const fullRadius = useCallback((): number => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return RADIUS_LARGE * 4;
    return Math.hypot(rect.width, rect.height) * 1.1;
  }, []);

  /** Write the smoothed values straight to CSS custom properties. */
  const paint = useCallback((): void => {
    const layer = layerRef.current;
    if (!layer) return;
    const c = current.current;
    layer.style.setProperty("--mask-x", `${c.x.toFixed(1)}px`);
    layer.style.setProperty("--mask-y", `${c.y.toFixed(1)}px`);
    layer.style.setProperty("--mask-radius", `${Math.max(c.radius, 0.1).toFixed(1)}px`);
  }, []);

  const startLoop = useCallback((): void => {
    if (rafRef.current !== null) return;

    const step = (): void => {
      const c = current.current;
      const t = target.current;
      const instant = reducedMotionRef.current;

      c.x = instant ? t.x : lerp(c.x, t.x, LERP);
      c.y = instant ? t.y : lerp(c.y, t.y, LERP);
      c.radius = instant ? t.radius : lerp(c.radius, t.radius, LERP);
      paint();

      const settled =
        Math.abs(c.x - t.x) < 0.2 &&
        Math.abs(c.y - t.y) < 0.2 &&
        Math.abs(c.radius - t.radius) < 0.3;

      if (settled) {
        c.x = t.x;
        c.y = t.y;
        c.radius = t.radius;
        paint();
        rafRef.current = null;
        return;
      }
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [paint]);

  const clearHideTimer = useCallback((): void => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  /** Pointer position relative to the stage, clamped inside its bounds. */
  const toLocal = useCallback((clientX: number, clientY: number): Vec2 => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clamp(clientX - rect.left, 0, rect.width),
      y: clamp(clientY - rect.top, 0, rect.height),
    };
  }, []);

  const moveTarget = useCallback(
    (clientX: number, clientY: number): void => {
      const p = toLocal(clientX, clientY);
      // First contact: start at the pointer so the spotlight grows in place instead of sweeping in.
      if (current.current.radius < 1) {
        current.current.x = p.x;
        current.current.y = p.y;
      }
      target.current.x = p.x;
      target.current.y = p.y;
      target.current.radius = pinnedRef.current ? fullRadius() : baseRadius();
      startLoop();
    },
    [baseRadius, fullRadius, startLoop, toLocal],
  );

  const deactivate = useCallback((): void => {
    hoveringRef.current = false;
    if (pinnedRef.current) return;
    target.current.radius = 0;
    setIsActive(false);
    startLoop();
  }, [startLoop]);

  const setPinnedBoth = useCallback(
    (next: boolean): void => {
      pinnedRef.current = next;
      setPinned(next);
      clearHideTimer();
      if (next) {
        target.current.radius = fullRadius();
        setIsActive(true);
      } else {
        target.current.radius = hoveringRef.current ? baseRadius() : 0;
        setIsActive(hoveringRef.current);
      }
      startLoop();
    },
    [baseRadius, clearHideTimer, fullRadius, startLoop],
  );

  const isGhostMouse = (): boolean =>
    Date.now() - lastTouchAtRef.current < GHOST_MOUSE_WINDOW_MS;

  /* ------------------------------ Mouse handlers ----------------------------- */

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>): void => {
    if (isGhostMouse()) return;
    clearHideTimer();
    hoveringRef.current = true;
    setIsActive(true);
    moveTarget(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>): void => {
    if (isGhostMouse()) return;
    moveTarget(e.clientX, e.clientY);
  };

  const handleMouseLeave = (): void => {
    if (isGhostMouse()) return;
    deactivate();
  };

  /* ------------------------------ Touch handlers ----------------------------- */

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>): void => {
    const touch = e.touches[0];
    if (!touch) return;
    lastTouchAtRef.current = Date.now();
    clearHideTimer();
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    hoveringRef.current = true;
    setIsActive(true);
    moveTarget(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>): void => {
    const touch = e.touches[0];
    if (!touch) return;
    lastTouchAtRef.current = Date.now();
    moveTarget(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>): void => {
    lastTouchAtRef.current = Date.now();
    const touch = e.changedTouches[0];
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!touch || !start) return;

    const moved = Math.hypot(touch.clientX - start.x, touch.clientY - start.y);
    if (moved < 10) {
      // A tap toggles the full second portrait on and off.
      hoveringRef.current = false;
      setPinnedBoth(!pinnedRef.current);
      return;
    }
    // After a drag the spotlight lingers briefly, then fades out.
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(deactivate, 900);
  };

  /* ------------------------- Natural image proportions ------------------------ */

  const readRatio = (e: SyntheticEvent<HTMLImageElement>): number | null => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    return naturalWidth > 0 && naturalHeight > 0 ? naturalWidth / naturalHeight : null;
  };

  const handleFirstLoad = (e: SyntheticEvent<HTMLImageElement>): void => {
    const ratio = readRatio(e);
    if (ratio !== null) setRatios((prev) => ({ ...prev, first: ratio }));
  };

  const handleSecondLoad = (e: SyntheticEvent<HTMLImageElement>): void => {
    const ratio = readRatio(e);
    if (ratio !== null) setRatios((prev) => ({ ...prev, second: ratio }));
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
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const layerStyle = {
    "--mask-feather": `${feather}%`,
    "--edge-feather": `${EDGE_FEATHER_PERCENT}%`,
  } as CSSProperties;
  const stageStyle = { "--ratio": ratios.first.toFixed(4) } as CSSProperties;
  const secondStyle = {
    "--ratio": ratios.second.toFixed(4),
    "--second-scale": String(SECOND_PORTRAIT_ALIGN.scale),
    "--second-x": `${SECOND_PORTRAIT_ALIGN.shiftX}%`,
    "--second-y": `${SECOND_PORTRAIT_ALIGN.shiftY}%`,
  } as CSSProperties;

  return (
    <figure className={`portrait portrait--${blend} ${isActive ? "is-active" : ""}`}>
      {/* No frame, border or card. The stage takes the exact proportions of the first image. */}
      <div
        ref={stageRef}
        className="portrait__stage"
        style={stageStyle}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Base layer (z-10): first portrait, shown whole */}
        <div className="portrait__layer portrait__layer--base">
          <Image
            src={firstSrc}
            alt={firstAlt}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 640px"
            className="portrait__img"
            draggable={false}
            onLoad={handleFirstLoad}
          />
        </div>

        {/* Top layer (z-20): second portrait, same height and baseline as the first,
            visible only through the feathered radial cursor mask */}
        <div
          ref={layerRef}
          className={`portrait__layer mask-layer ${isActive ? "is-active" : ""}`}
          style={layerStyle}
          aria-hidden="true"
        >
          <div className="portrait__second" style={secondStyle}>
            <div className="portrait__edge portrait__edge--x">
              <div className="portrait__edge portrait__edge--y">
                <Image
                  src={secondSrc}
                  alt={secondAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 640px"
                  className="portrait__img"
                  draggable={false}
                  onLoad={handleSecondLoad}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Small, quiet hint below the portrait so it never touches the face */}
      <figcaption className="portrait__hint">
        <span className="cue" aria-hidden="true">
          <span className="cue__dot" />
          <span className="cue__text cue__text--pointer">Move to reveal</span>
          <span className="cue__text cue__text--touch">Touch to reveal</span>
        </span>
        <button
          type="button"
          className="portrait__toggle"
          aria-pressed={pinned}
          onClick={() => setPinnedBoth(!pinnedRef.current)}
        >
          {pinned ? "Show first portrait" : "Show second portrait"}
        </button>
      </figcaption>
    </figure>
  );
}