"use client";

import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";
import styles from "./TottoJourney.module.css";

const threshold = 0.8;

// Resting poses belong to the content, including sticky and tilted cards.
// Only the airborne sprite moves independently of its section.
export default function TottoJourney() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dog = ref.current;
    const route = dog?.parentElement;
    if (!dog || !route) return;

    const stops = route.querySelectorAll<HTMLElement>("[data-totto]");
    const cards = route.querySelectorAll<HTMLElement>("[data-step] [data-totto]");
    const motion = window.matchMedia(MOTION_OK);
    const visible = new Set<HTMLElement>();
    let current: HTMLElement | undefined;
    let jump: Animation | undefined;

    const visit = (next?: HTMLElement) => {
      if (next === current) return;
      const previous = current;
      if (jump) {
        jump.onfinish = null;
        jump.cancel();
      }
      previous?.removeAttribute("data-landed");
      current = next;
      if (!next) return;

      const target = next.getBoundingClientRect();
      const from = previous && visible.has(previous) ? previous.getBoundingClientRect() : null;
      const origin = route.getBoundingClientRect();
      const size = target.width;
      const x = target.left - origin.left;
      const y = target.top - origin.top;
      const direction = x + size / 2 < origin.width / 2 ? 1 : -1;
      next.style.scale = `${direction} 1`;

      // If the previous stop has scrolled away, hop in locally.
      const startX = from ? from.left - origin.left : x - direction * size * 0.85;
      const dx = Math.max(0, Math.min(startX, origin.width - size)) - x;
      const dy = from ? from.bottom - target.bottom : 0;
      const face = dx > 0 ? -1 : 1;
      const frame = (progress: number) => {
        const lift = 4 * progress * (1 - progress) * size * 0.72;
        const left = x + dx * (1 - progress);
        const top = y + dy * (1 - progress) - lift;
        return {
          transform: `translate(${left}px, ${top}px) scaleX(${face})`,
          visibility: "visible",
          opacity: from ? 1 : Math.min(1, progress * 4),
        };
      };

      dog.style.width = `${size}px`;
      jump = dog.animate(
        Array.from({ length: 13 }, (_, i) => frame(i / 12)),
        { duration: from ? 480 : 340 }
      );
      jump.onfinish = () => next.setAttribute("data-landed", "");
    };

    const observer = new IntersectionObserver((entries) => {
      let entering: HTMLElement | undefined;
      for (const entry of entries) {
        const stop = entry.target as HTMLElement;
        if (entry.intersectionRatio >= threshold) {
          visible.add(stop);
          entering ??= stop;
        } else {
          visible.delete(stop);
        }
      }
      // Sticky cards can all intersect at once after a fast swipe. Only
      // the last card in the stack is in front of the others.
      let next = entering ?? Array.from(visible).at(-1);
      if (window.scrollY === 0 && visible.has(stops[0])) {
        next = stops[0];
      } else if (next?.closest("[data-step]")) {
        next = Array.from(cards).findLast((card) => visible.has(card));
      }
      visit(next);
    }, { rootMargin: "-80px 0px -40px", threshold });

    function syncMotion() {
      observer.disconnect();
      visible.clear();
      visit();
      if (motion.matches) stops.forEach((stop) => observer.observe(stop));
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      visit();
    };
  }, []);

  return <span ref={ref} aria-hidden="true" className={styles.flight} />;
}
