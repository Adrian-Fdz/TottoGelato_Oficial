"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { sabores } from "@/data/sabores";
import styles from "./SaboresPreview.module.css";

const flavors = [
  {
    name: "Galleta de Jengibre",
    tag: "Navidad · Especias",
    desc: "Jengibre, especias y trocitos de galleta: la galleta de las fiestas hecha gelato.",
    img: "/images/helados/portada/galleta-jengibre.webp",
    accent: "#a8652f",
  },
  {
    name: "Ponche Navideño",
    tag: "Navidad · Frutal",
    desc: "El ponche de las posadas, con fruta y canela, convertido en gelato.",
    img: "/images/helados/portada/ponche-navideno.webp",
    accent: "#d9822b",
  },
  {
    name: "Tronco Navideño",
    tag: "Navidad · Chocolate",
    desc: "Vainilla y chocolate en remolino, como el pastel de la cena de Navidad.",
    img: "/images/helados/portada/tronco-navideno.webp",
    accent: "#5b3a29",
  },
  {
    name: "Crème Brûlée",
    tag: "Cremoso · Caramelo",
    desc: "Crema delicada con notas de azúcar quemada, el postre francés en vasito.",
    img: "/images/helados/portada/creme-brulee.webp",
    accent: "#c9963f",
  },
];

/**
 * Horizontal accordion: four vertical slices, one open at a time. Hover,
 * focus or tap opens a slice; on phones the same slices stack vertically.
 */
export default function SaboresPreview() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="sabores"
      className="snap-section relative overflow-x-clip bg-[#fbf7e6] py-28 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-texture-waffle opacity-70" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red">
              Nuestra selección
            </span>
            <h2 className="mt-4 font-condensed text-[clamp(2.75rem,6vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-tight text-totto-dark">
              Sabores que{" "}
              <br className="hidden lg:block" />
              se antojan
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-totto-dark/70 md:text-lg">
            Elaborados cada día en lotes pequeños. Pasa el cursor (o toca) para destapar cada uno.
          </p>
        </div>

        <div className={styles.stage} data-reveal="fade">
          <span aria-hidden="true" data-totto="sniff" className="bottom-full right-[16%] max-w-16 md:max-w-24" />
          {flavors.map((f, i) => {
            const open = i === active;
            return (
              <article
                key={f.name}
                className={styles.slice}
                style={{ "--i": i, "--after": i > active ? 1 : 0, "--open": open ? 1 : 0 } as CSSProperties}
              >
                <div className={styles.window}>
                  <div onMouseEnter={() => setActive(i)} className={`group overflow-hidden bg-totto-dark ${styles.content}`}>
                    <Image
                      src={f.img}
                      alt={`Gelato de ${f.name} de Totto Gelato`}
                      fill
                      sizes="(min-width: 768px) 680px, 100vw"
                      className={`object-cover transition-[scale,filter] duration-1000 ease-(--ease-out-soft) ${
                        open ? "scale-100 saturate-100" : "scale-125 saturate-50"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-700 ${
                        open
                          ? "bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                          : "bg-black/45"
                      }`}
                    />

                    {/* Toggle covering the slice (keyboard and touch) */}
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-expanded={open}
                      aria-label={`Ver ${f.name}`}
                      data-cursor={open ? undefined : "Destapar"}
                      className="absolute inset-0 z-10"
                    />

                    {/* Collapsed label */}
                    <div
                      className={`pointer-events-none absolute inset-0 flex items-center justify-between px-6 transition-opacity duration-300 md:flex-col md:justify-end md:px-0 md:pb-8 ${
                        open ? "opacity-0" : "opacity-100 delay-300"
                      }`}
                    >
                      <span className="font-condensed text-2xl font-bold uppercase tracking-tight text-totto-cream md:rotate-180 md:text-3xl md:[writing-mode:vertical-rl]">
                        {f.name}
                      </span>
                      <span className="h-3 w-3 rounded-full md:mt-4" style={{ backgroundColor: f.accent }} />
                    </div>

                    {/* Expanded content */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 transition-[opacity,translate] duration-500 md:p-10 ${
                        open ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0"
                      }`}
                    >
                      <span
                        className="inline-flex rounded-full px-3 py-1 text-xs font-bold text-white"
                        style={{ backgroundColor: f.accent }}
                      >
                        {f.tag}
                      </span>
                      <h3 className="mt-4 max-w-lg font-condensed text-4xl font-bold uppercase leading-none tracking-tight text-white md:text-6xl">
                        {f.name}
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 md:text-base">{f.desc}</p>
                    </div>

                    {/* Index counter, top right */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-6 top-6 z-20 font-condensed text-lg font-bold text-white/70 transition-opacity duration-500 ${
                        open ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {i + 1}/{flavors.length}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative mt-14 flex justify-center" data-reveal>
          <span aria-hidden="true" data-totto="sit" className="top-full left-[12%] md:top-auto md:bottom-0 md:right-[calc(50%+9rem)] md:left-auto" />
          <Magnetic>
            <Link
              href="/sabores"
              className="group inline-flex items-center gap-3 rounded-full bg-[#690d0d] py-2 pl-7 pr-2 text-sm font-bold text-totto-cream shadow-lg transition-colors duration-300 hover:bg-[#520909]"
            >
              Ver los {sabores.length} sabores
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-totto-cream text-[#690d0d] transition-transform duration-500 group-hover:rotate-[-45deg]">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
