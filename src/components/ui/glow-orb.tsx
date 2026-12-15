"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Orange glow for the dark cards. It rests where `className` places it; while a mouse
 * is over the card it drifts after the pointer and brightens, and when the pointer
 * leaves it floats back. Put it inside a `relative overflow-hidden` card.
 * Touch screens and reduced motion keep it still.
 */
export function GlowOrb({ className, rest = 0.3, active = 0.55 }: { className?: string; rest?: number; active?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(rest);
  const drift = { stiffness: 70, damping: 16, mass: 1 };
  const sx = useSpring(x, drift);
  const sy = useSpring(y, drift);
  const sScale = useSpring(scale, { stiffness: 120, damping: 20 });
  const sOpacity = useSpring(opacity, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const orb = ref.current;
    const card = orb?.parentElement;
    if (!orb || !card || reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // The orb moves by transform, so offsetLeft/offsetTop still give its resting spot.
    const onMove = (event: PointerEvent) => {
      const box = card.getBoundingClientRect();
      x.set(event.clientX - box.left - (orb.offsetLeft + orb.offsetWidth / 2));
      y.set(event.clientY - box.top - (orb.offsetTop + orb.offsetHeight / 2));
      scale.set(0.85);
      opacity.set(active);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
      scale.set(1);
      opacity.set(rest);
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, rest, active, x, y, scale, opacity]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ x: sx, y: sy, scale: sScale, opacity: sOpacity }}
      className={cn("pointer-events-none absolute rounded-full bg-accent blur-3xl", className)}
    />
  );
}
