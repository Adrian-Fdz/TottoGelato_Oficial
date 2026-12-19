"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let instance: Lenis | null = null;

/** Scrolls to the top through Lenis when active, natively otherwise. */
export function scrollToTop() {
  if (instance) instance.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Freezes page scrolling behind an overlay (lightbox, menu) and restores it. */
export function setScrollLocked(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}

/**
 * Mounted once in the root layout. Adds inertial wheel scrolling and keeps
 * GSAP's ScrollTrigger in lockstep with it: Lenis is driven by the GSAP
 * ticker, and every Lenis frame tells ScrollTrigger to re-read the position,
 * so scrubbed and pinned animations never lag behind the smoothed scroll.
 *
 * Lenis replaces native scroll-snap and CSS smooth scrolling, so the `lenis`
 * class it puts on <html> switches those off in globals.css. Touch keeps the
 * native momentum, and reduced-motion users get the plain browser scroll.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 0.9,
      // Lenis already accounts for the header via scroll-padding-top on html.
      anchors: true,
      autoRaf: false,
    });
    instance = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
