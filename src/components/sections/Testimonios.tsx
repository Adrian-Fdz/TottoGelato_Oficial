"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Testimonios.module.css";

// Resúmenes de opiniones públicas de Google Maps consultadas el 22/12/2026.
const testimonials = [
  {
    name: "Victor Daniel Pantoja Garfias",
    photo: "local/vitrina",
    lead: "Clásicos deliciosos y sabores que sorprenden.",
    review: "Considera a Totto una de las mejores heladerías de la Ciudad de México y destaca sus ediciones de temporada, especialmente las inspiradas en Lucky Charms y donas Krispy Kreme.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Karla Sánchez",
    photo: "local/artesanal",
    lead: "Una gran variedad y pequeños detalles que enamoran.",
    review: "Le encantaron los conos, las opciones de toppings y el chocolatito en forma de huella que acompaña a cada helado. Recomienda Totto para disfrutar de un buen postre.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Alo González (Alo Glez)",
    photo: "local/compartir",
    lead: "Una experiencia que vale la pena repetir.",
    review: "Destaca la calidad de los gelatos, el buen precio y la amabilidad del equipo. Disfruta encontrar sabores distintos con frecuencia.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Lorena Herrera",
    photo: "galeria_perro_totto",
    lead: "Un paseo con premio, también para los peludos.",
    review: "Disfrutó todos los gelatos que probó, agradeció el excelente servicio y contó que su perrito también salió consentido de la visita.",
    rating: 5,
    source: "Google",
  },
];

function SourceIcon({ source }: { source: string }) {
  if (source === "Google")
    return (
      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
    );
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function Postmark() {
  return (
    <svg aria-hidden="true" className={styles.postmark} viewBox="0 0 158 100" fill="none" stroke="currentColor" strokeWidth="2">
      {[38, 46, 54, 62].map(y => (
        <path key={y} d={`M2 ${y}q11 -7 22 0t22 0t22 0`} />
      ))}
      <g transform="rotate(13 109 50)">
        <circle cx="109" cy="50" r="46" strokeWidth="2.6" />
        <circle cx="109" cy="50" r="41" strokeDasharray="1 3" />
        <circle cx="109" cy="50" r="26" />
        <path id="totto-stamp-top" d="M80 50a29 29 0 0 1 58 0" stroke="none" />
        <path id="totto-stamp-base" d="M72 50a37 37 0 0 0 74 0" stroke="none" />
        <g fill="currentColor" stroke="none" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.25">
          <text><textPath href="#totto-stamp-top" startOffset="50%">TOTTO GELATO</textPath></text>
          <text><textPath href="#totto-stamp-base" startOffset="50%">NARVARTE</textPath></text>
          <circle cx="76" cy="54" r="2" />
          <circle cx="142" cy="54" r="2" />
          <g transform="translate(109 51) rotate(-24)">
            <ellipse cx="-13" cy="-4" rx="3.6" ry="5.2" transform="rotate(-24 -13 -4)" />
            <ellipse cx="13" cy="-4" rx="3.6" ry="5.2" transform="rotate(24 13 -4)" />
            <ellipse cx="-5" cy="-11" rx="4" ry="5.6" />
            <ellipse cx="5" cy="-11" rx="4" ry="5.6" />
            <path d="M-11 6Q0 -10 11 6C17 15 8 16 3 14Q0 13 -3 14C-8 16 -17 15 -11 6Z" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={back ? "rotate-180" : undefined}>
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} de 5 estrellas`} className="flex gap-1 text-totto-honey">
      {Array.from({ length: rating }, (_, i) => (
        <svg key={i} aria-hidden="true" className="size-5 md:size-6" viewBox="0 0 24 24" fill="currentColor"
          stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="m12 2 3 6.5 7 .9-5.2 5 1.4 7-6.2-3.6-6.2 3.6 1.4-7-5.2-5 7-.9Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonios() {
  const card = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    if (!card.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => setCanPlay(inView && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.6;
      sync();
    }, { threshold: 0.6 });
    observer.observe(card.current);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  function select(next: number) {
    setPaused(true);
    setIndex((next + testimonials.length) % testimonials.length);
  }

  return (
    <section id="testimonios" aria-labelledby="reviews-heading" className={`snap-section bg-texture-waffle ${styles.section}`}>
      <div className="mx-auto max-w-6xl">
        <header className="text-center" data-reveal>
          <p className={styles.kicker}>Lo que dicen nuestros clientes</p>
          <h2 id="reviews-heading" className={styles.title}>
            De boca{" "}
            <span className="relative inline-block text-totto-red">en boca
              <svg aria-hidden="true" viewBox="0 0 250 23" className="absolute top-full left-0 w-full" fill="none">
                <path d="M4 17Q92 -1 246 9Q141 7 64 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </h2>
        </header>

        <div role="group" aria-roledescription="carrusel" aria-label="Reseñas de clientes" className={styles.carousel}
          onKeyDown={event => {
            if (event.key === "ArrowLeft") select(index - 1);
            if (event.key === "ArrowRight") select(index + 1);
          }}>
          <div className={styles.card} ref={card} data-reveal="fade"
            onTouchStart={event => {
              const finger = event.touches[0];
              touch.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
            }}
            onTouchEnd={event => {
              if (!touch.current) return;
              const finger = event.changedTouches[0];
              const dx = finger.clientX - touch.current.x;
              const dy = finger.clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1));
            }}>
            <span aria-hidden="true" data-totto="sit" className={styles.totto} />
            <Postmark />
            <div className={styles.photos} aria-hidden="true">
              {testimonials.map((item, i) => (
                <Image key={item.photo} src={`/images/${item.photo}.webp`} alt="" fill
                  sizes="(min-width: 1152px) 450px, (min-width: 768px) 38vw, 94vw"
                  className={i === index ? styles.current : undefined} />
              ))}
            </div>
            <div className={styles.notes} aria-live={paused || !canPlay ? "polite" : "off"} aria-atomic="true">
              {testimonials.map((item, i) => (
                <figure key={item.name} aria-hidden={i !== index} className={styles.note}>
                  <Stars rating={item.rating} />
                  <p className={styles.reviewText}>
                    <strong>{item.lead}</strong> {item.review}
                  </p>
                  <figcaption>
                    <span className="font-bold">{item.name}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-totto-dark/75">
                      <SourceIcon source={item.source} /> {item.source} · Resumen
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.footer}>
            <div className={styles.controls}>
              <button type="button" aria-label="Reseña anterior" className={styles.arrow} onClick={() => select(index - 1)}>
                <Arrow back />
              </button>
              {testimonials.map((item, i) => (
                <button key={item.name} type="button" className={styles.tab} aria-pressed={i === index}
                  aria-label={`Leer reseña de ${item.name}`} onClick={() => select(i)}>
                  <span>
                    {canPlay && i === index && !paused && (
                      <span aria-hidden="true" className={styles.timer}
                        onAnimationEnd={() => setIndex((i + 1) % testimonials.length)} />
                    )}
                  </span>
                </button>
              ))}
              <button type="button" aria-label="Reseña siguiente" className={styles.arrow} onClick={() => select(index + 1)}>
                <Arrow />
              </button>
              <button type="button" className={styles.pause} onClick={() => setPaused(!paused)}
                aria-label={paused ? "Reanudar reseñas" : "Pausar reseñas"}>
                <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                  <path d={paused ? "M4 2 18 10 4 18Z" : "M4 2h4v16H4zm8 0h4v16h-4z"} />
                </svg>
              </button>
            </div>
            <a className={styles.maps} href="https://www.google.com/maps/place/totto+gelato/data=!4m2!3m1!1s0x85d1ff12d2602757:0x5594c11e6dae3397"
              target="_blank" rel="noopener noreferrer">
              <SourceIcon source="Google" />
              <strong>4.7 / 5</strong> · 181 reseñas en Google
              <span className="-rotate-45"><Arrow /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
