"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { setScrollLocked } from "@/components/ui/SmoothScroll";
import styles from "./About.module.css";

const photos = [
  {
    chapter: "Cachorro",
    src: "/images/album/cachorro.webp",
    alt: "Totto cachorro con la cabeza inclinada junto a un perrito de pelo largo",
    caption: "Dos pequeños amigos",
    story: "Cuesta creer que alguna vez fue así de chiquito. Aunque esas patotas ya lo delataban.",
    landscape: true,
  },
  {
    chapter: "En casa",
    src: "/images/album/patio.webp",
    alt: "Totto recostado en el patio con las patas delanteras extendidas",
    caption: "El estirón",
    story: "Creció hasta que las patas le quedaron a la medida.",
  },
  {
    chapter: "En casa",
    src: "/images/album/mueca.webp",
    alt: "Totto sacude la cabeza con las orejas al aire",
    caption: "Justo a tiempo",
    story: "Un segundo antes o después y nos perdíamos esta cara.",
  },
  {
    chapter: "En casa",
    src: "/images/album/siesta.webp",
    alt: "Totto duerme acurrucado sobre una cama junto a la ventana",
    caption: "Cinco minutos más",
    story: "Un rayito de sol, una cama entera y Totto hecho bolita en una esquina.",
  },
  {
    chapter: "En casa",
    src: "/images/galeria_perro_totto.webp",
    alt: "Totto con un pequeño San Bernardo de peluche entre las patas",
    caption: "Totto y su miniatura",
    story: "Otra vez dos amigos en la foto. Ahora el chiquito es de peluche.",
  },
  {
    chapter: "Saludos",
    src: "/images/album/patita.webp",
    alt: "Totto sonríe y pone una de sus patas en una mano",
    caption: "Mucho gusto",
    story: "Para darle la mano a Totto casi hacen falta las dos.",
  },
  {
    chapter: "Saludos",
    src: "/images/album/paseo.webp",
    alt: "Totto junto a dos personas en la calle, mientras una de ellas le acaricia la cabeza",
    caption: "Una pausa en el paseo",
    story: "Siempre hay tiempo para saludar, sobre todo si hay caricias de por medio.",
  },
  {
    chapter: "Saludos",
    src: "/images/album/saludo.webp",
    alt: "Totto se asoma sonriente con las patas apoyadas en la puerta",
    caption: "¿Quién llegó?",
    story: "Así queríamos que te sintieras al entrar a la heladería.",
  },
  {
    chapter: "Heladería",
    src: "/images/album/equipo.webp",
    alt: "Totto junto a una integrante del equipo con el uniforme de Totto Gelato",
    caption: "Parte del equipo",
    story: "Ahí está Totto por partida doble, en el bordado y junto a los pies.",
    thumbPosition: "center 12%",
  },
  {
    chapter: "Heladería",
    src: "/images/album/heladeria.webp",
    alt: "Totto sentado junto a la caja de la heladería, mirando hacia la entrada",
    caption: "Una visita al local",
    story: "De la puerta de casa a la puerta de la heladería, con la misma cara de gusto.",
  },
  {
    chapter: "Heladería",
    src: "/images/Totto-Perfil.webp",
    alt: "Totto de perfil con la gorra de la heladería",
    caption: "El de la gorra",
    story: "Nos prestó su nombre y dejó su huella en la última «o» del logo.",
  },
];

const chapters = [...new Set(photos.map(photo => photo.chapter))];

export default function TottoAlbum() {
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[current];
  const chapter = chapters.indexOf(photo.chapter);
  const move = (step: number) => setCurrent(i => (i + step + photos.length) % photos.length);

  useEffect(() => {
    const row = strip.current;
    const thumb = row?.children[current] as HTMLElement | undefined;
    if (!row || !thumb || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2 });
  }, [current]);

  useEffect(() => {
    if (!expanded) return;
    dialog.current?.showModal();
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [expanded]);

  const swipe = {
    onTouchStart(event: React.TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: React.TouchEvent) {
      if (!start.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.current.x;
      const dy = touch.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
    },
  };

  const controls = (
    <div className={styles.controls}>
      <button type="button" aria-label="Foto anterior" onClick={() => move(-1)}>←</button>
      <span aria-live="polite" aria-atomic="true">
        {current + 1} / {photos.length}
        <span className="sr-only">. {photo.caption}. {photo.story}</span>
      </span>
      <button type="button" aria-label="Foto siguiente" onClick={() => move(1)}>→</button>
    </div>
  );

  return (
    <section id="album-totto" aria-labelledby="album-titulo" className="snap-section bg-texture-waffle px-5 pt-8 pb-14 md:px-8 md:py-20"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className={styles.album} data-reveal>
        <div className="self-end text-center">
          <p className={styles.eyebrow}>Álbum familiar</p>
          <h2 id="album-titulo" className={styles.title}>Así creció <span className="text-totto-red">Totto</span></h2>
        </div>

        <div className={styles.photoSlot}>
          <figure className={styles.print} data-landscape={!!photo.landscape} {...swipe}>
            <button type="button" className="relative block w-full cursor-zoom-in" aria-haspopup="dialog"
              aria-label={`Ampliar foto. ${photo.alt}`} onClick={() => setExpanded(true)}>
              <Image key={photo.src} src={photo.src} alt={photo.alt} fill
                sizes="(min-width: 1200px) 440px, (min-width: 768px) 40vw, 85vw"
                draggable={false} className="rounded-xl object-contain motion-safe:animate-fade-in" />
              <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-[#fffdf5]/95" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6M10 7v6" />
                </svg>
              </span>
            </button>
            <figcaption className="pt-[4%] text-center font-semibold italic">{photo.caption}</figcaption>
          </figure>
        </div>

        <div className="self-start">
          <div role="group" aria-label="Capítulos del álbum" className={styles.timeline}>
            {chapters.map((name, index) => (
              <button type="button" key={name} aria-pressed={chapter === index}
                onClick={() => setCurrent(photos.findIndex(item => item.chapter === name))}>
                <span aria-hidden="true" />
                {name}
              </button>
            ))}
            <span aria-hidden="true" data-totto="sit" className="bottom-[calc(100%-0.6rem)] max-w-14 -translate-x-1/2 lg:max-w-20"
              style={{left: `${(chapter + 0.5) * 100 / chapters.length}%`}} />
          </div>

          <p key={photo.src} className="mx-auto mt-2 min-h-[5em] max-w-[calc(100vw-9.5rem)] text-center text-sm leading-relaxed text-pretty text-totto-dark/80 motion-safe:animate-fade-in md:mt-5 md:max-w-md md:text-base lg:text-lg">
            {photo.story}
          </p>
          {controls}
        </div>
      </div>

      <div ref={strip} className={styles.strip} role="group" aria-label="Todas las fotos de Totto">
        {photos.map(({src, caption, landscape, thumbPosition}, index) => (
          <button type="button" key={src} aria-pressed={index === current} aria-label={`Foto ${index + 1}. ${caption}`}
            onClick={() => setCurrent(index)}>
            <Image src={src} alt="" width={80} height={80} draggable={false}
              style={{objectPosition: landscape ? "right" : thumbPosition}} className="size-full rounded-xl object-cover" />
          </button>
        ))}
      </div>

      {expanded && (
        <dialog ref={dialog} className={styles.viewer} aria-label="Foto ampliada de Totto" onClose={() => setExpanded(false)}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <button type="button" className={styles.close} aria-label="Cerrar foto" onClick={() => dialog.current?.close()}>×</button>
          <figure {...swipe}>
            <div className="relative h-[70svh] w-[94vw]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 960px, 94vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center font-semibold">{photo.caption}</figcaption>
          </figure>
          {controls}
        </dialog>
      )}
    </section>
  );
}
