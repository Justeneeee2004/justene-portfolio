"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import createGlobe, { type COBEOptions, type Marker } from "cobe";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export type Location = [lat: number, lng: number];

/** A client on the globe. Each time their dot turns to the front, their words pop up
 * around it as a short run of small bubbles, one per line. */
export interface GlobePin {
  location: Location;
  /** The client's words, one bubble per line, shown word for word and in order. */
  lines: string[];
  author: string;
  /** Shown after the name, such as the client's city. */
  detail: string;
}

const THETA = 0.12;
// Radians per millisecond while no client is near the front: a turn then takes 7 seconds.
const SPIN = (Math.PI * 2) / 7_000;
// Near the front the turn slows to 3% of that speed, which leaves about eight seconds to
// read the bubbles. SLOW_WIDTH is the width of that slow stretch, in radians.
const SLOW = 0.97;
const SLOW_WIDTH = 0.45;
// Bubbles show while their dot is within this many radians (about 24 degrees) of the front.
const WINDOW = 0.42;
// Pins closer together than this (radians of arc, about 6 degrees) share a dot and take turns.
const SAME_DOT = 0.1;
// The first client starts this far (radians) before the front, so its words pop up about a
// second after the globe appears.
const LEAD = 1;
// Radians per pixel dragged.
const DRAG = 1 / 160;
// cobe draws the sphere across 80% of the canvas, with markers on its surface.
const SPHERE = 0.8;
// Bubble layout in pixels: from the dot's center to the nearest bubbles (tail included),
// between stacked bubbles, from the bubbles to the edges, and from a tail to a corner.
const GAP = 12;
const STACK = 6;
const EDGE = 6;
const CORNER = 14;
// The stack zigzags left and right of the middle by this share of the width.
const ZIGZAG = 0.04;

type Vec = [number, number, number];

/** A latitude and longitude as cobe places it on the unit sphere. */
function toVec([lat, lng]: Location): Vec {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  return [-Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
}

/** The phi at which a longitude faces the viewer. */
const frontOf = (lng: number) => (3 * Math.PI) / 2 - (lng * Math.PI) / 180;

/** An angle folded into -PI to PI. */
const fold = (a: number) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));

/** Where cobe draws a point at this phi, as fractions of its square canvas. This is the
 * projection cobe itself uses to anchor its markers. */
function project(v: Vec, phi: number): [x: number, y: number] {
  const [cp, sp, ct, st] = [Math.cos(phi), Math.sin(phi), Math.cos(THETA), Math.sin(THETA)];
  const x = cp * v[0] + sp * v[2];
  const y = sp * st * v[0] + ct * v[1] - cp * st * v[2];
  return [(1 + x * SPHERE) / 2, (1 - y * SPHERE) / 2];
}

/** Groups pins that share a dot into stops. Each pass of a stop shows the next pin's words. */
function toStops(pins: GlobePin[], vecs: Vec[]) {
  const stops: { front: number; at: Vec; pins: number[] }[] = [];
  vecs.forEach((v, i) => {
    const same = stops.find((s) => s.at[0] * v[0] + s.at[1] * v[1] + s.at[2] * v[2] > Math.cos(SAME_DOT));
    if (same) same.pins.push(i);
    else stops.push({ front: frontOf(pins[i].location[1]), at: v, pins: [i] });
  });
  return stops;
}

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
    diffuse: 2.0,
    mapBrightness: 3.8,
    mapBaseBrightness: 0.26,
    baseColor: [0.66, 0.62, 0.57],
    markerColor: [0.898, 0.557, 0.427],
    glowColor: [0.26, 0.22, 0.18],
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
 * Dotted globe (cobe, WebGL) that keeps turning and can be dragged sideways. Each
 * time a client's dot turns to the front, the globe slows and the client's words pop
 * out of the dot as small bubbles, stacked above and below it. Pins that share a dot
 * take turns, one per pass. It starts when it nears the viewport and pauses off
 * screen. With reduced motion it stays still with the first client in front, and the
 * clients take turns every ten seconds.
 *
 * The globe is the largest square that fits the element, centered; size and place the
 * element with `className`. It is decorative, so give the words to screen readers too.
 */
export function Globe({ pins, className }: { pins: GlobePin[]; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const pingRef = useRef<HTMLSpanElement>(null);
  const groupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef<Theme>("light");
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    themeRef.current = resolvedTheme === "dark" ? "dark" : "light";
    redrawRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    const ping = pingRef.current;
    const groups = pins.map((_, i) => groupRefs.current[i]);
    if (!stage || !host || !ping || groups.some((g) => !g)) return;
    // Each pin's bubbles, in reading order.
    const wraps = groups.map((g) => Array.from(g!.children) as HTMLElement[]);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const vecs = pins.map((p) => toVec(p.location));
    const stops = toStops(pins, vecs);
    const turn = stops.map(() => 0); // which pin each stop shows next
    const markers: Marker[] = pins.map((p) => ({ location: p.location, size: 0.06 }));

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
    let cycle = 0;
    let cancelPending: (() => void) | null = null;

    // Auto rotation starts with the first client a little before the front.
    let spin = (stops[0]?.front ?? 0) - (reduce ? 0 : LEAD);
    let drag = 0; // where dragging has pointed the globe
    let shown = 0; // drawn drag offset, easing toward `drag`
    let phi = spin;
    let dragging = false;
    let lastX = 0;

    // Layout, measured when something resizes so that the frame loop only writes.
    let stageW = 0;
    let stageH = 0;
    let size = 0;
    const boxes = wraps.map((list) => list.map(() => ({ w: 0, h: 0 })));

    // The stop whose bubbles are open, the pin they show, each bubble's left edge, and
    // the bubbles whose tails point at the dot.
    let openStop = -1;
    let openPin = -1;
    let lefts: number[] = [];
    let tails: number[] = [];

    /** 1 when a client faces the viewer, falling to 0 away from the front. */
    const nearFront = (at: number) => {
      let near = 0;
      for (const s of stops) near = Math.max(near, Math.exp(-((fold(at - s.front) / SLOW_WIDTH) ** 2)));
      return near;
    };

    /** Lays out the open bubbles around the point where their dot crosses the middle:
     * about half stacked above it and the rest below, reading top to bottom. The
     * bubbles stay put while the dot drifts past; the two next to it point at it. */
    const layout = () => {
      if (openPin < 0) return;
      const sizes = boxes[openPin];
      const n = sizes.length;
      const midX = stageW / 2;
      const y0 = (stageH - size) / 2 + project(vecs[openPin], stops[openStop].front)[1] * size;
      const tall = (from: number, to: number) =>
        sizes.slice(from, to).reduce((sum, b, i) => sum + b.h + (i ? STACK : 0), 0);
      // Room left over when `k` bubbles go above the dot (negative when they overflow).
      const spare = (k: number) => Math.min(y0 - GAP - EDGE - tall(0, k), stageH - EDGE - y0 - GAP - tall(k, n));
      const want = Math.ceil(n / 2);
      const splits = Array.from({ length: n + 1 }, (_, k) => k);
      const fits = splits.filter((k) => spare(k) >= 0).sort((a, b) => Math.abs(a - want) - Math.abs(b - want));
      const above = fits[0] ?? splits.reduce((best, k) => (spare(k) > spare(best) ? k : best), want);

      const tops: number[] = [];
      let y = y0 - GAP;
      for (let i = above - 1; i >= 0; i--) {
        y -= sizes[i].h;
        tops[i] = y;
        y -= STACK;
      }
      y = y0 + GAP;
      for (let i = above; i < n; i++) {
        tops[i] = y;
        y += sizes[i].h + STACK;
      }
      lefts = sizes.map(({ w }, i) =>
        Math.round(clamp(midX + (i % 2 ? 1 : -1) * ZIGZAG * stageW - w / 2, EDGE, stageW - EDGE - w))
      );
      tails = [above - 1, above].filter((i) => i >= 0 && i < n);
      wraps[openPin].forEach((el, i) => {
        const top = Math.round(tops[i]);
        el.style.transform = `translate(${lefts[i]}px, ${top}px)`;
        el.dataset.tail = i === above - 1 ? "down" : i === above ? "up" : "";
        // Each bubble grows out of the dot.
        el.style.setProperty("--ox", `${midX - lefts[i]}px`);
        el.style.setProperty("--oy", `${y0 - top}px`);
      });
    };

    /** Keeps the ping on the open bubbles' dot and the tails next to it pointing at it. */
    const track = () => {
      if (openPin < 0) return;
      const [fx, fy] = project(vecs[openPin], phi);
      const x = (stageW - size) / 2 + fx * size;
      const y = (stageH - size) / 2 + fy * size;
      ping.style.transform = `translate(${x}px, ${y}px)`;
      for (const i of tails) {
        const tail = clamp(x - lefts[i], CORNER, boxes[openPin][i].w - CORNER);
        wraps[openPin][i].style.setProperty("--tail", `${tail}px`);
      }
    };

    /** Opens the bubbles of a stop (-1 for none). The stop it leaves moves on to its next pin. */
    const openAt = (stop: number) => {
      if (stop === openStop) return;
      if (openPin >= 0) {
        groups[openPin]!.removeAttribute("data-open");
        turn[openStop] = (turn[openStop] + 1) % stops[openStop].pins.length;
      }
      openStop = stop;
      openPin = stop < 0 ? -1 : stops[stop].pins[turn[stop]];
      ping.toggleAttribute("data-on", openPin >= 0);
      if (openPin < 0) return;
      layout();
      track();
      groups[openPin]!.setAttribute("data-open", "");
    };

    /** Opens the bubbles of the stop nearest the front, if one is close enough. */
    const overlay = () => {
      let stop = -1;
      let best = WINDOW;
      stops.forEach((s, i) => {
        const off = Math.abs(fold(phi - s.front));
        if (off < best) [stop, best] = [i, off];
      });
      openAt(stop);
      track();
    };

    const draw = (now: number) => {
      frame = 0;
      if (!globe || !visible) return;
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      if (!reduce && !dragging) spin += dt * SPIN * (1 - SLOW * nearFront(spin + shown));
      shown += (drag - shown) * (1 - Math.exp(-dt / 110));
      phi = spin + shown;

      const state: Partial<COBEOptions> = { phi };
      if (palette !== themeRef.current) {
        palette = themeRef.current;
        Object.assign(state, PALETTES[palette]);
      }
      globe.update(state);
      overlay();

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
        phi,
        theta: THETA,
        mapSamples: 16000,
        markers,
        markerElevation: 0,
        ...PALETTES[palette],
      });
      // cobe adds a <style> to <head> for CSS anchor variables and rewrites it every
      // frame, which restyles the whole page each frame. These markers have no ids,
      // so it stays empty; detached, those writes cost nothing. The bubbles are placed
      // with the same projection instead (see `project`).
      for (const el of Array.from(document.head.children)) {
        if (el.tagName === "STYLE" && !headBefore.has(el)) el.remove();
      }
      // The world map is decoded after the first frame, so keep drawing for a moment.
      settleUntil = performance.now() + 1500;
      timer = window.setTimeout(() => (canvas.style.opacity = "1"), 120);
      kick();
      // With reduced motion the globe stays still, so the words change on a timer instead.
      if (reduce) {
        cycle = window.setInterval(() => {
          if (!visible || openStop < 0 || stops[openStop].pins.length < 2) return;
          const stop = openStop;
          openAt(-1);
          openAt(stop);
        }, 10_000);
      }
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
    io.observe(stage);

    const measure = () => {
      stageW = stage.clientWidth;
      stageH = stage.clientHeight;
      size = host.offsetWidth;
      wraps.forEach((list, p) => list.forEach((el, i) => (boxes[p][i] = { w: el.offsetWidth, h: el.offsetHeight })));
      if (globe && size) globe.update({ width: size, height: size });
      layout();
      track();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(host);
    for (const el of wraps.flat()) ro.observe(el);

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
      clearInterval(cycle);
      cancelPending?.();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      redrawRef.current = () => {};
      for (const el of groups) el!.removeAttribute("data-open");
      ping.removeAttribute("data-on");
      if (globe) {
        globe.destroy();
        // Free the GPU context now instead of waiting for garbage collection.
        const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      host.replaceChildren();
    };
  }, [pins]);

  return (
    <div ref={stageRef} aria-hidden="true" className={cn("relative [container-type:size]", className)}>
      <div
        ref={hostRef}
        // The sphere fills the middle 80% of the canvas; the clip keeps drags and the
        // grab cursor on the globe instead of the empty corners around it.
        className="absolute inset-0 m-auto size-[min(100cqw,100cqh)] touch-pan-y select-none [clip-path:circle(45%)] [@media(pointer:fine)]:cursor-grab"
      />
      <span ref={pingRef} className="globe-ping pointer-events-none absolute top-0 left-0" />
      {pins.map((pin, p) => (
        <div
          key={p}
          ref={(el) => {
            groupRefs.current[p] = el;
          }}
          className="pointer-events-none absolute inset-0"
        >
          {pin.lines.map((line, i) => {
            const last = i === pin.lines.length - 1;
            const text = `${i === 0 ? "“" : ""}${line}${last ? "”" : ""}`;
            return (
              <div key={i} className="absolute top-0 left-0 w-max max-w-[min(16rem,calc(100%-12px))]">
                <div
                  className="globe-bubble rounded-[10px] bg-ink px-2.5 py-[5px] text-ink-fg shadow-lift"
                  style={{ "--d": i } as CSSProperties}
                >
                  <p className="text-[10.5px] leading-[1.4]">
                    {text.split(" ").map((word, w) => (
                      <Fragment key={w}>
                        {w > 0 && " "}
                        <span className="globe-word" style={{ "--w": w } as CSSProperties}>
                          {word}
                        </span>
                      </Fragment>
                    ))}
                  </p>
                  {last && (
                    <p className="mt-0.5 flex items-center gap-1.5 text-[10px] leading-[1.4] text-ink-fg/60">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        <span className="font-medium text-ink-fg">{pin.author}</span> · {pin.detail}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
