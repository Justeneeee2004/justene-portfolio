"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertia scrolling for mouse and trackpad. Touch screens keep native scrolling, and
 * Lenis turns smoothing off by itself for people who prefer reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      // Lists with their own scroll bar (gallery picker, menus) keep scrolling natively.
      allowNestedScroll: true,
      // Clicking a link mid-glide must not carry the old momentum into the new page.
      stopInertiaOnNavigate: true,
      // While a dialog locks the page (Radix marks <body>), the wheel must not move the page behind it.
      virtualScroll: () => !document.body.hasAttribute("data-scroll-locked"),
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
