"use client";

import { useEffect, useRef } from "react";
import createGlobe, { type COBEOptions, type Marker } from "cobe";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type Location = [lat: number, lng: number];

// Davao City is home, and both Octopulse reviews come from the Davao region.
const HOME: Location = [7.1907, 125.4553];

// Home, plus the other places NAPMI's applicants came from (that project's results
// list California, Eastern Europe, the Maldives, Singapore and the Philippines).
const MARKERS: Marker[] = [
  { location: HOME, size: 0.08 },
  { location: [1.3521, 103.8198], size: 0.045 }, // Singapore
  { location: [4.1755, 73.5093], size: 0.045 }, // Maldives
  { location: [44.4268, 26.1025], size: 0.045 }, // Eastern Europe
  { location: [36.7783, -119.4179], size: 0.045 }, // California
];

// cobe's angle for a longitude. The globe turns eastward, so it starts with Davao
// 40 degrees west of center: in view on load, and drifting toward the middle.
const START_PHI = Math.PI - ((HOME[1] * Math.PI) / 180 - Math.PI / 2) - 0.7;
const THETA = 0.12;
// Radians per millisecond: one full turn takes 40 seconds.
const SPIN = (Math.PI * 2) / 40_000;
// Radians per pixel dragged.
const DRAG = 1 / 160;

type Theme = "light" | "dark";
type Palette = Pick<
  COBEOptions,
  "dark" | "diffuse" | "mapBrightness" | "mapBaseBrightness" | "baseColor" | "markerColor" | "glowColor" | "opacity"
>;

// A pale pearl on the light card and a darker sphere on the dark one. Land dots are
// strong and sea dots faint, so the globe still reads while the Pacific faces you.
// Markers use --accent for each theme.
const PALETTES: Record<Theme, Palette> = {
  light: {
    dark: 0,
    diffuse: 1.1,
    mapBrightness: 1.3,
    mapBaseBrightness: 0.25,
    baseColor: [1, 0.98, 0.95],
    markerColor: [0.851, 0.467, 0.341],
    glowColor: [0.93, 0.9, 0.85],
    opacity: 1,
  },
  dark: {
    dark: 1,
    diffuse: 1.3,
    mapBrightness: 1.4,
    mapBaseBrightness: 0.22,
    baseColor: [0.6, 0.57, 0.53],
    markerColor: [0.898, 0.557, 0.427],
    glowColor: [0.14, 0.12, 0.1],
    opacity: 1,
  },
};

/** Runs `fn` when the browser is idle (soon after, at the latest), so building the
 * WebGL scene does not compete with the page's first render. Returns a cancel. */
function queue(fn: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout: 700 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 150);
  return () => window.clearTimeout(id);
}

/**
 * Dotted globe (cobe, WebGL) that turns slowly and can be dragged sideways.
 * It starts when it nears the viewport and pauses off screen. With reduced
 * motion it stays still, with the Philippines in view. Size it with `className`;
 * it is always square.
 */
export function Globe({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef<Theme>("light");
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    themeRef.current = resolvedTheme === "dark" ? "dark" : "light";
    redrawRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The canvas is made here rather than in JSX because cobe wraps it in a div of
    // its own, which React must not try to reconcile.
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%;opacity:0;transition:opacity 1.2s ease";
    host.append(canvas);

    let globe: ReturnType<typeof createGlobe> | null = null;
    let palette: Theme | null = null;
    let frame = 0;
    let last = 0;
    let visible = false;
    let settleUntil = 0;
    let timer = 0;
    let cancelPending: (() => void) | null = null;

    let spin = START_PHI; // auto rotation
    let drag = 0; // where dragging has pointed the globe
    let shown = 0; // drawn drag offset, easing toward `drag`
    let dragging = false;
    let lastX = 0;

    const draw = (now: number) => {
      frame = 0;
      if (!globe || !visible) return;
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      if (!reduce && !dragging) spin += dt * SPIN;
      shown += (drag - shown) * (1 - Math.exp(-dt / 110));

      const state: Partial<COBEOptions> = { phi: spin + shown };
      if (palette !== themeRef.current) {
        palette = themeRef.current;
        Object.assign(state, PALETTES[palette]);
      }
      globe.update(state);

      const settling = dragging || Math.abs(drag - shown) > 1e-4 || now < settleUntil;
      if (!reduce || settling) frame = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (frame || !globe || !visible) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    };
    redrawRef.current = kick;

    const create = () => {
      cancelPending = null;
      const width = host.offsetWidth;
      if (globe || !width) return;
      palette = themeRef.current;
      const headBefore = new Set(document.head.children);
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height: width,
        phi: spin,
        theta: THETA,
        mapSamples: 16000,
        markers: MARKERS,
        markerElevation: 0,
        ...PALETTES[palette],
      });
      // cobe adds a <style> to <head> for CSS anchor variables and rewrites it every
      // frame, which restyles the whole page each frame. These markers have no ids,
      // so it stays empty; detached, those writes cost nothing.
      for (const el of Array.from(document.head.children)) {
        if (el.tagName === "STYLE" && !headBefore.has(el)) el.remove();
      }
      // The world map is decoded after the first frame, so keep drawing for a moment.
      settleUntil = performance.now() + 1500;
      timer = window.setTimeout(() => (canvas.style.opacity = "1"), 120);
      kick();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) {
          cancelAnimationFrame(frame);
          frame = 0;
        } else if (globe) kick();
        else if (!cancelPending) cancelPending = queue(create);
      },
      { rootMargin: "200px" }
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      const width = host.offsetWidth;
      if (globe && width) globe.update({ width, height: width });
    });
    ro.observe(host);

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      lastX = event.clientX;
      host.setPointerCapture(event.pointerId);
      host.style.cursor = "grabbing";
      kick();
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      drag += (event.clientX - lastX) * DRAG;
      lastX = event.clientX;
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      host.style.cursor = "";
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    };
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      cancelPending?.();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      redrawRef.current = () => {};
      if (globe) {
        globe.destroy();
        // Free the GPU context now instead of waiting for garbage collection.
        const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      host.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn(
        // The sphere fills the middle 80% of the canvas; the clip keeps drags and the
        // grab cursor on the globe instead of the empty corners around it.
        "aspect-square touch-pan-y select-none [clip-path:circle(45%)] [@media(pointer:fine)]:cursor-grab",
        className
      )}
    />
  );
}
