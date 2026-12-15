"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { sabores } from "@/data/sabores";

const flavors = [
  {
    name: "Ferrero",
    tag: "Chocolate · Avellana",
    desc: "Avellana y chocolate en un gelato inspirado en el Ferrero.",
    img: "/images/helados/portada/ferrero.webp",
    accent: "#7c5c43",
  },
  {
    name: "Maracuyá",
    tag: "Sorbeto · Frutal",
    desc: "Fresco y ácido, para los días de calor en la Narvarte.",
    img: "/images/helados/portada/maracuya.webp",
    accent: "#e2a347",
  },
  {
    name: "Cajeta",
    tag: "Cremoso",
    desc: "Un clásico mexicano convertido en gelato cremoso.",
    img: "/images/helados/portada/cajeta.webp",
    accent: "#b9783a",
  },
  {
    name: "Frutos Rojos",
    tag: "Sorbeto · Frutal",
    desc: "Frutos rojos con todo su color y su toque ácido.",
    img: "/images/helados/portada/frutos-rojos.webp",
    accent: "#c94f6d",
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

        <div className="flex h-auto flex-col gap-3 md:h-[600px] md:flex-row" data-reveal="fade">
          {flavors.map((f, i) => {
            const open = i === active;
            return (
              <article
                key={f.name}
                onMouseEnter={() => setActive(i)}
                className={`group relative overflow-hidden rounded-[2rem] bg-totto-dark transition-[flex-grow,height] duration-700 ease-[var(--ease-out-soft)] ${
                  open ? "h-[460px] md:h-auto md:flex-[3.4]" : "h-24 md:h-auto md:flex-1"
                }`}
              >
                {/*
                  The photo keeps the size of an open slice at all times and the
                  slice only clips it. With `fill` it was resized and redrawn on
                  every frame of the open/close animation.
                */}
                <Image
                  src={f.img}
                  alt={`Gelato de ${f.name} de Totto Gelato`}
                  width={900}
                  height={900}
                  sizes="(min-width: 768px) 680px, 100vw"
                  className={`absolute left-0 top-1/2 h-[460px] w-full max-w-none -translate-y-1/2 object-cover transition-[scale,filter] duration-1000 ease-(--ease-out-soft) md:left-1/2 md:top-0 md:h-full md:w-[calc((min(100vw,80rem)-6.25rem)*0.54)] md:-translate-x-1/2 md:translate-y-0 ${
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
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center" data-reveal>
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
