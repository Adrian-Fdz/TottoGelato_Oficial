import { gsap, prefersReducedMotion } from "@/lib/gsap";

export type BurstKind = "sprinkle" | "paw" | "heart";

const PAW =
  '<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%" aria-hidden="true"><ellipse cx="6.5" cy="9" rx="2.1" ry="2.7"/><ellipse cx="17.5" cy="9" rx="2.1" ry="2.7"/><ellipse cx="10.2" cy="5.2" rx="2" ry="2.6"/><ellipse cx="13.8" cy="5.2" rx="2" ry="2.6"/><path d="M12 12.4c2.7 0 5.4 2.1 5.4 4.6 0 1.9-1.5 2.9-3.2 2.9-.9 0-1.5-.3-2.2-.3s-1.3.3-2.2.3c-1.7 0-3.2-1-3.2-2.9 0-2.5 2.7-4.6 5.4-4.6Z"/></svg>';

const HEART =
  '<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%" aria-hidden="true"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"/></svg>';

// Brand palette plus a strawberry pink, so sprinkles read as gelato toppings.
const COLORS = ["#aa2323", "#e2a347", "#7d9770", "#fffae2", "#7c5c43", "#f2a7b8"];

type BurstOptions = {
  kind?: BurstKind;
  count?: number;
  spread?: number;
  colors?: string[];
};

/**
 * Throws a handful of particles out of a point on the screen and lets them
 * fall with a little gravity. Purely decorative: the nodes are aria-hidden,
 * removed on completion, and nothing runs for reduced-motion users.
 */
export function burst(x: number, y: number, options: BurstOptions = {}) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;

  const { kind = "sprinkle", count = 14, spread = 110, colors = COLORS } = options;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.setAttribute("aria-hidden", "true");
    const color = colors[i % colors.length];
    const size = kind === "sprinkle" ? 0 : 14 + Math.random() * 14;

    el.style.cssText =
      "position:fixed;left:0;top:0;pointer-events:none;z-index:120;will-change:transform,opacity;";

    if (kind === "sprinkle") {
      el.style.width = `${4 + Math.random() * 3}px`;
      el.style.height = `${10 + Math.random() * 6}px`;
      el.style.borderRadius = "999px";
      el.style.background = color;
    } else {
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.color = kind === "heart" ? (i % 3 === 0 ? "#fffae2" : "#aa2323") : color;
      el.innerHTML = kind === "heart" ? HEART : PAW;
    }

    document.body.appendChild(el);

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const distance = spread * (0.45 + Math.random() * 0.55);

    gsap.set(el, { x, y, xPercent: -50, yPercent: -50, scale: 0, rotation: Math.random() * 360 });
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, { scale: 1, duration: 0.18, ease: "back.out(3)" })
      .to(
        el,
        {
          x: x + Math.cos(angle) * distance,
          y: y + Math.sin(angle) * distance - 30,
          rotation: `+=${120 + Math.random() * 180}`,
          duration: 0.8,
          ease: "power3.out",
        },
        0
      )
      .to(el, { y: `+=${70 + Math.random() * 50}`, opacity: 0, duration: 0.55, ease: "power1.in" }, 0.5);
  }
}
