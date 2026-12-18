"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const pasos = [
  {
    num: "01",
    title: "Selección de ingredientes",
    desc: "Buscamos frutas frescas de temporada mexicana y materias primas de origen como el pistache siciliano.",
    img: "/images/proceso_ingredientes.webp",
    imgAlt: "Mango, maracuyá y pistaches en un tazón sobre una mesa de cocina",
    tone: "bg-white",
    chip: "bg-totto-pistachio/15 text-totto-pistachio",
    detail: "Fruta de temporada",
  },
  {
    num: "02",
    title: "Mezcla sin aditivos",
    desc: "Combinamos todo a mano sin bases industriales, estabilizantes químicos ni saborizantes artificiales.",
    img: "/images/proceso_mezcla.webp",
    imgAlt: "Manos mezclando a mano gelato de fresa con un batidor en un tazón de acero",
    tone: "bg-[#f1f6ef]",
    chip: "bg-totto-red/10 text-totto-red",
    detail: "Cero bases industriales",
  },
  {
    num: "03",
    title: "Maduración en frío",
    desc: "Reposo controlado a baja temperatura durante 12 a 24 horas para potenciar la intensidad del sabor real.",
    img: "/images/proceso_maduracion.webp",
    imgAlt: "Tanque de acero inoxidable en una cámara fría durante la maduración del gelato",
    tone: "bg-[#f5eed3]",
    chip: "bg-totto-hazelnut/15 text-totto-hazelnut",
    detail: "12 a 24 horas",
  },
  {
    num: "04",
    title: "Resultado cremoso",
    desc: "Mantecamos lentamente inyectando el mínimo de aire para lograr la densidad y textura italiana perfecta.",
    img: "/images/proceso_mantecacion.webp",
    imgAlt: "Gelato de pistache saliendo de la mantecadora",
    tone: "bg-[#fbe9cf]",
    chip: "bg-totto-honey/20 text-[#9a6418]",
    detail: "Mantecación lenta",
  },
];

/**
 * The four steps stack like a deck: each card sticks under the header and
 * the next one slides over it, while the covered card shrinks back and
 * dims. Sticky positioning does the stacking (so it also works without
 * JS); GSAP only adds the scrubbed shrink and shade.
 */
export default function Proceso() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-step]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          });
          tl.to(card, { scale: 0.92, ease: "none" }, 0).to(
            card.querySelector("[data-shade]"),
            { opacity: 0.4, ease: "none" },
            0
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-step-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.25 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: img, start: "top bottom", end: "top 30%", scrub: true },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="proceso"
      className="snap-section relative overflow-x-clip bg-[#fbf7e6] py-28 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/FondoGelato.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fbf7e6] via-[#fbf7e6]/60 to-[#fbf7e6]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Sticky intro */}
        <div className="lg:col-span-5">
          <div className="relative lg:sticky lg:top-32" data-reveal="left">
            <span aria-hidden="true" data-totto="sit" className="bottom-full left-4 lg:top-[calc(100%+1rem)] lg:bottom-auto lg:left-1/3" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red">Así lo hacemos</span>
            <h2 className="mt-4 font-condensed text-[clamp(2.75rem,5.4vw,5rem)] font-bold uppercase leading-[0.95] tracking-tight text-totto-dark">
              Cuatro pasos,{" "}
              cero atajos
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-totto-dark/75 md:text-lg">
              A diferencia del helado industrial con aditivos y aire inyectado, nuestro gelato se elabora lentamente para preservar la pureza de cada ingrediente.
            </p>
            <div className="mt-10">
              <Magnetic>
                <Link
                  href="/nosotros#metodo-artesanal"
                  className="group inline-flex items-center gap-3 rounded-full bg-totto-red py-2 pl-7 pr-2 text-sm font-bold text-totto-cream shadow-lg transition-colors duration-300 hover:bg-totto-red-dark"
                >
                  Conoce el método completo
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-totto-cream text-totto-red transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Stacking deck */}
        <ol className="space-y-6 lg:col-span-7">
          {pasos.map((paso, i) => (
            <li
              key={paso.num}
              data-step
              className={`sticky origin-top overflow-hidden rounded-[2rem] border border-totto-red/10 shadow-xl shadow-totto-dark/10 will-change-transform ${paso.tone}`}
              style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-[340px]">
                  <span aria-hidden="true" data-totto={i % 2 ? "play" : "stand"} className="bottom-2 left-5 lg:hidden" />
                  <Image
                    data-step-img
                    src={paso.img}
                    alt={paso.imgAlt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-8 p-7 md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${paso.chip}`}>{paso.detail}</span>
                    <span
                      aria-hidden="true"
                      className="font-condensed text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:2px_rgba(170,35,35,0.45)]"
                    >
                      {paso.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-condensed text-3xl font-bold uppercase leading-tight tracking-tight text-totto-dark md:text-4xl">
                      {paso.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-totto-dark/75 md:text-base">{paso.desc}</p>
                  </div>
                </div>
              </div>
              <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-totto-dark opacity-0" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
