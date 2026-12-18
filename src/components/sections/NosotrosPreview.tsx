"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { burst } from "@/lib/burst";
import { gsap, SplitText, useGSAP, MOTION_OK, hasFinePointer } from "@/lib/gsap";

const STORAGE_KEY = "totto-caricias";

// One shared prize code: the shop honors it a single time. It ships in the page
// bundle and the counter lives in the visitor's browser, so treat it as a game,
// not as a secured coupon.
const GOAL = 1000;
// The progress line stays hidden until here, so the prize is a surprise.
const REVEAL_AT = 600;
// A new hint every 100 pets, never saying what is coming.
const TEASERS = [
  "Totto levantó una oreja",
  "Mmm... Totto está tramando algo",
  "Totto fue a asomarse al congelador",
  "Totto no deja de mirar la vitrina",
  "Totto esconde algo detrás de la pata",
  "Totto ya casi no puede guardar el secreto",
  "Huele a sorpresa...",
  "Totto está muy inquieto, no pares",
  "Ya casi, ya casi, ya casi...",
];
const PRIZE_CODE = "TOTTO-GUAU-1000";

function moodFor(pets: number) {
  if (pets === 0) return "Hazle cariño a Totto";
  if (pets < 5) return "Totto mueve la cola";
  if (pets < 15) return "Totto ya es tu amigo";
  if (pets < 40) return "Totto quiere otra bola de vainilla";
  if (pets < 100) return "Totto te nombró cliente del mes";
  if (pets < GOAL) return TEASERS[Math.floor(pets / 100) - 1];
  return "¡Totto te debe un helado!";
}

export default function NosotrosPreview() {
  const ref = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLButtonElement>(null);
  const [pets, setPets] = useState(0);

  // The pet counter is a per-visitor convenience: it survives reloads in this
  // browser and silently starts from zero when storage is unavailable.
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved > 0) setPets(saved);
    } catch {}
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const paragraph = ref.current?.querySelector<HTMLElement>("[data-scrub]");
        let split: SplitText | undefined;
        if (paragraph) {
          split = SplitText.create(paragraph, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.12 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: { trigger: paragraph, start: "top 85%", end: "bottom 45%", scrub: true },
            }
          );
        }

        gsap.fromTo(
          "[data-totto-frame]",
          { rotation: -4, yPercent: 8 },
          {
            rotation: 2,
            yPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );

        // 3D tilt toward the pointer on the photo.
        const photo = photoRef.current;
        if (!photo || !hasFinePointer()) return () => split?.revert();
        const rx = gsap.quickTo(photo, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(photo, "rotationY", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = photo.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx(((e.clientY - r.top) / r.height - 0.5) * -14);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        photo.addEventListener("pointermove", move);
        photo.addEventListener("pointerleave", leave);
        return () => {
          photo.removeEventListener("pointermove", move);
          photo.removeEventListener("pointerleave", leave);
          split?.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const pet = (e: React.MouseEvent) => {
    const next = pets + 1;
    setPets(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {}
    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    const won = next === GOAL;
    burst(x, y, {
      kind: won || next % 4 === 0 ? "heart" : "paw",
      count: won ? 40 : 7,
      spread: won ? 260 : 90,
      colors: ["#fffae2", "#e2a347", "#aa2323"],
    });
  };

  return (
    <section ref={ref} id="nosotros" className="snap-section relative overflow-x-clip bg-totto-white py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:px-8 lg:grid-cols-12 lg:gap-20">
        {/* Totto */}
        <div className="lg:col-span-5" data-reveal="left">
          <div data-totto-frame className="relative mx-auto max-w-md [perspective:1000px]">
            <span aria-hidden="true" data-totto="sleep" className="right-[15%] bottom-[99%]" />
            <button
              ref={photoRef}
              type="button"
              onClick={pet}
              data-cursor="Acariciar"
              aria-label="Hacerle cariño a Totto"
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-totto-cream/30 shadow-2xl shadow-totto-dark/20 ring-1 ring-totto-red/10 [transform-style:preserve-3d]"
            >
              <Image
                src="/images/Totto-Perfil.webp"
                alt="Totto, el San Bernardo de 10 años que inspiró la heladería"
                fill
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105 group-active:scale-[1.02]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-3 text-left">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">El CEO</span>
                  <span className="block font-condensed text-3xl font-bold uppercase text-white">Totto</span>
                </span>
                <span
                  aria-live="polite"
                  className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-totto-red-dark shadow"
                >
                  {pets > 0 ? `${pets} ${pets === 1 ? "caricia" : "caricias"}` : "Tócalo"}
                </span>
              </span>
            </button>
            <p className="mt-4 text-center text-sm font-semibold text-totto-dark/60">{moodFor(pets)}</p>

            {pets < REVEAL_AT ? null : pets < GOAL ? (
              <div className="mt-4">
                <div
                  role="progressbar"
                  aria-label="Caricias para la sorpresa"
                  aria-valuemin={0}
                  aria-valuemax={GOAL}
                  aria-valuenow={pets}
                  className="mt-2 h-2 overflow-hidden rounded-full bg-totto-red/10"
                >
                  <div
                    className="h-full origin-left rounded-full bg-totto-red transition-transform duration-300"
                    style={{ transform: `scaleX(${pets / GOAL})` }}
                  />
                </div>
                <p className="mt-1.5 text-center text-xs text-totto-dark/50">
                  {pets} de {GOAL}
                </p>
              </div>
            ) : (
              <div role="status" className="mt-4 rounded-3xl border-2 border-dashed border-totto-red bg-white p-5 text-center shadow-lg">
                <p className="font-condensed text-2xl font-bold uppercase tracking-tight text-totto-dark">
                  ¡Ganaste un helado!
                </p>
                <p className="mt-2 select-all font-condensed text-3xl font-bold tracking-widest text-totto-red">
                  {PRIZE_CODE}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-totto-dark/60">
                  Muestra este código en la tienda. Se canjea una sola vez: gana quien llegue primero.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Story */}
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red" data-reveal>
            La inspiración detrás de la marca
          </span>
          <h2
            className="mt-4 font-condensed text-[clamp(2.75rem,5.4vw,5rem)] font-bold uppercase leading-[0.95] tracking-tight text-totto-dark"
            data-reveal
          >
            Nuestra historia y filosofía
          </h2>

          <p
            data-scrub
            className="mt-10 text-2xl font-medium leading-snug tracking-tight text-totto-dark md:text-[2rem] md:leading-[1.25]"
          >
            Totto Gelato nació de la pasión por la heladería tradicional italiana y está inspirado en Totto, nuestro noble San Bernardo de 10 años, que le da identidad y calidez a nuestro local.
          </p>

          <div className="mt-10 grid gap-6 text-sm leading-relaxed text-totto-dark/70 sm:grid-cols-2 md:text-base" data-reveal>
            {/* TODO: validar el claim "sin conservadores" antes de seguir publicandolo. */}
            <p>
              Como nuestro fiel compañero, creemos que el gelato debe ser honesto y transparente: cada receta se hace desde cero en lotes pequeños, con fruta de temporada y sin bases industriales, saborizantes artificiales ni conservadores.
            </p>
            <p>
              Combinamos la mantecación lenta florentina con la calidez del barrio de la Narvarte, en un espacio familiar donde cada tina cuenta una historia de dedicación y cariño.
            </p>
          </div>

          <div className="relative mt-12" data-reveal>
            <span aria-hidden="true" data-totto="wave" className="right-[15%] top-full sm:top-auto sm:bottom-0" />
            <Magnetic>
              <Link
                href="/nosotros"
                className="group inline-flex items-center gap-3 rounded-full bg-totto-dark py-2 pl-7 pr-2 text-sm font-bold text-totto-cream shadow-lg transition-colors duration-300 hover:bg-black"
              >
                Conoce la historia completa
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-totto-cream text-totto-dark transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
