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

    const timeline = route.querySelector<HTMLElement>("[data-totto-timeline]");
    const catalog = route.querySelector<HTMLElement>("[data-totto-catalog]");
    const stops = Array.from(route.querySelectorAll<HTMLElement>("[data-totto]"))
      .filter(stop => !timeline?.contains(stop) && !catalog?.contains(stop));
    const selectedStop = () => timeline?.querySelector<HTMLElement>('[aria-pressed="true"] [data-totto]');
    const cards = route.querySelectorAll<HTMLElement>("[data-step] [data-totto]");
    const motion = window.matchMedia(MOTION_OK);
    const visible = new Set<HTMLElement>();
    let current: HTMLElement | undefined;
    let jump: Animation | undefined;

    const visit = (next?: HTMLElement) => {
      if (next === current) return;
      const previous = current;
      // A second selection can happen mid-flight. Continue from the visible sprite.
      const airborne = jump?.playState === "running" ? dog.getBoundingClientRect() : null;
      if (jump) {
        jump.onfinish = null;
        jump.cancel();
      }
      previous?.removeAttribute("data-landed");
      current = next;
      if (!next) return;

      const target = next.getBoundingClientRect();
      const fromTimeline = timeline && previous && timeline.contains(previous);
      const from = airborne ?? (previous && (visible.has(previous) || (fromTimeline && visible.has(timeline)))
        ? previous.getBoundingClientRect() : null);
      const origin = route.getBoundingClientRect();
      const size = target.width;
      const x = target.left - origin.left;
      const y = target.top - origin.top;
      const direction = x + size / 2 < origin.width / 2 ? 1 : -1;
      // Timeline poses face into the track, independently of the viewport.
      const toTimeline = timeline?.contains(next);
      if (!toTimeline) next.style.scale = `${direction} 1`;

      // If the previous stop has scrolled away, hop in locally.
      const startX = from ? from.left - origin.left : x - direction * size * 0.85;
      const dx = Math.max(0, Math.min(startX, origin.width - size)) - x;
      const dy = from ? from.bottom - target.bottom : 0;
      const face = dx > 0 ? -1 : 1;
      // Leave room for the photo caption, even if a second click redirects a leap.
      const height = fromTimeline && toTimeline ? Math.max(0, size * 0.46 + dy / 2) : size * 0.72;
      const frame = (progress: number) => {
        const lift = 4 * progress * (1 - progress) * height;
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
      } else if (timeline && visible.has(timeline)) {
        next = selectedStop() ?? undefined;
      } else if (next?.closest("[data-step]")) {
        next = Array.from(cards).findLast((card) => visible.has(card));
      }
      visit(next);
    }, { rootMargin: "-80px 0px -40px", threshold });

    // The same journey handles scroll, keyboard, swipe and button selections.
    const changes = new MutationObserver(records => {
      if (timeline && visible.has(timeline)) visit(selectedStop() ?? undefined);
      for (const record of records) {
        if (record.target !== catalog) continue;
        for (const node of record.removedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          node.querySelectorAll<HTMLElement>("[data-totto]").forEach(stop => {
            visible.delete(stop);
            observer.unobserve(stop);
          });
        }
        for (const node of record.addedNodes) {
          if (node instanceof HTMLElement) node.querySelectorAll("[data-totto]").forEach(stop => observer.observe(stop));
        }
      }
    });

    function syncMotion() {
      observer.disconnect();
      changes.disconnect();
      visible.clear();
      visit();
      if (!motion.matches) return;
      stops.forEach(stop => observer.observe(stop));
      if (timeline) {
        observer.observe(timeline);
        changes.observe(timeline, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
      }
      if (catalog) {
        catalog.querySelectorAll("[data-totto]").forEach(stop => observer.observe(stop));
        changes.observe(catalog, { childList: true });
      }
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      changes.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      visit();
    };
  }, []);

  return <span ref={ref} aria-hidden="true" className={styles.flight} />;
}
