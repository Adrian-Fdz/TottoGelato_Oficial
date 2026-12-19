"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./About.module.css";

const phases = [
  {
    label: "Ingredientes",
    title: "Elegimos los ingredientes",
    description: "Buscamos fruta mexicana en su punto y elegimos el pistache de Sicilia y el cacao por su sabor. Partimos de ingredientes frescos, sin bases industriales ni esencias artificiales.",
    image: "/images/proceso_ingredientes.webp",
    alt: "Mango, maracuyá y pistaches en la mesa del taller",
  },
  {
    label: "Mezcla",
    title: "Ajustamos la mezcla",
    description: "Un mango maduro ya lleva su propio dulzor. Para cada receta ajustamos el azúcar, las grasas y los sólidos de la leche hasta dar con el punto de congelación que buscamos, sin espesantes artificiales.",
    image: "/images/proceso_mezcla.webp",
    alt: "Mezcla de gelato de fresa en un tazón de acero",
  },
  {
    label: "Reposo",
    title: "Dejamos reposar",
    description: "Las bases pasteurizadas reposan entre 12 y 24 horas a 4 °C. Durante ese tiempo se hidratan las proteínas de la leche y los aromas se integran en la mezcla.",
    image: "/images/proceso_maduracion.webp",
    alt: "Tanque de acero donde madura la mezcla en frío",
  },
  {
    label: "Mantecación",
    title: "Mantecamos despacio",
    description: "La mantecadora italiana enfría y bate al mismo tiempo. Al girar despacio incorpora menos de un 30 % de aire y conseguimos un gelato denso, sedoso y de sabor intenso.",
    image: "/images/proceso_mantecacion.webp",
    alt: "Gelato de pistache recién salido de la mantecadora",
  },
];

export default function MetodoArtesanal() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-in-view", entry.isIntersecting);
    }, { rootMargin: "-15% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metodo-artesanal" ref={section} data-paused={paused}
      className="snap-section bg-totto-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[76rem]">
        <div className="text-center" data-reveal>
          <p className={styles.eyebrow}>El taller</p>
          <h2 className={styles.title}>Del mercado <span className="text-totto-red">a la vitrina</span></h2>
        </div>

        <div className="relative mt-20 lg:mt-24" data-reveal>
          <span aria-hidden="true" data-totto="sleep" className="right-[9%] bottom-full max-w-20 lg:max-w-28" />
          <div className="on-dark overflow-hidden rounded-[2rem] bg-[#690d0d] text-totto-cream">
            <div role="group" aria-label="Etapas de elaboración" className="grid grid-cols-4 border-b border-totto-cream/30">
              {phases.map((phase, index) => (
                <button key={phase.label} type="button" aria-pressed={active === index} aria-controls="paso-actual"
                  aria-label={`Paso ${index + 1}. ${phase.label}`}
                  onClick={() => { setActive(index); setPaused(true); }}
                  className="relative flex min-h-16 cursor-pointer items-center justify-center gap-3 py-4 font-condensed text-lg font-bold text-totto-cream/65 uppercase transition-colors hover:bg-white/10 aria-pressed:bg-white/10 aria-pressed:text-totto-cream md:py-6 lg:text-2xl">
                  <span className="tabular-nums">0{index + 1}</span>
                  <span className="hidden md:inline">{phase.label}</span>
                  {active === index && (
                    <span aria-hidden="true" className={styles.timer}
                      onAnimationEnd={() => setActive((index + 1) % phases.length)} />
                  )}
                </button>
              ))}
            </div>
            <div id="paso-actual" className="grid items-stretch gap-6 p-4 md:grid-cols-2 md:gap-10 md:p-8 lg:gap-16 lg:p-12">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl md:aspect-auto md:min-h-80 lg:min-h-96">
                {phases.map((phase, index) => (
                  <Image key={phase.image} src={phase.image} alt={phase.alt} aria-hidden={index !== active}
                    fill sizes="(min-width: 1280px) 530px, (min-width: 768px) 44vw, 92vw"
                    className={`object-cover motion-safe:transition-[opacity,scale] motion-safe:duration-700 ${index === active ? "opacity-100" : "scale-105 opacity-0"}`} />
                ))}
                <button type="button" onClick={() => setPaused(!paused)}
                  aria-label={paused ? "Reanudar recorrido automático" : "Pausar recorrido automático"}
                  className="absolute bottom-4 left-4 grid size-12 cursor-pointer place-items-center rounded-full bg-totto-cream text-[#690d0d] shadow-lg motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:hidden">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
                    <path d={paused ? "M6 3 21 12 6 21Z" : "M5 4h5v16H5zm9 0h5v16h-5z"} />
                  </svg>
                </button>
              </div>
              <div className="grid pr-12 pb-5 pl-2 md:items-center md:px-0 md:py-6 lg:pr-10" aria-live={paused ? "polite" : "off"}>
                {phases.map((phase, index) => (
                  <div key={phase.title} aria-hidden={active !== index}
                    className="col-start-1 row-start-1 aria-hidden:invisible motion-safe:transition-[opacity,translate] motion-safe:duration-500 motion-safe:aria-hidden:translate-y-3 motion-safe:aria-hidden:opacity-0">
                    <h3 className="font-condensed text-3xl leading-tight font-bold tracking-tight uppercase md:text-4xl lg:text-5xl">
                      {phase.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-pretty text-totto-cream/90 md:text-base lg:text-lg">
                      {phase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
