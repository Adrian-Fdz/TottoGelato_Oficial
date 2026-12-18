import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import { orderMessage, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Página no encontrada | Totto Gelato",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="relative flex flex-1 items-center overflow-hidden bg-[#fbf7e6] px-6 py-20 md:px-8 md:py-[clamp(2rem,6svh,5rem)]">
      <div className="pointer-events-none absolute inset-0 bg-texture-waffle opacity-70" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red">Error 404</span>

          <p
            aria-hidden="true"
            className="mt-2 font-condensed text-[clamp(6rem,22vw,13rem)] md:text-[clamp(5rem,min(18vw,24svh),13rem)] font-bold leading-[0.8] tracking-tight text-[#690d0d]"
          >
            404
          </p>

          <h1 className="mt-6 md:mt-[clamp(0.75rem,3svh,1.5rem)] font-condensed text-[clamp(2.25rem,5vw,3.75rem)] font-bold uppercase leading-[0.95] tracking-tight text-totto-dark">
            Se nos cayó el cono
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-totto-dark/70 md:mx-0 md:text-lg">
            La página que buscas no existe o cambió de lugar. Mientras limpiamos, regresa al inicio o elige un sabor.
          </p>

          <div className="mt-8 md:mt-[clamp(1rem,4svh,2rem)] flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-[#690d0d] py-2 pl-7 pr-2 text-sm font-bold text-totto-cream shadow-lg shadow-[#690d0d]/25 transition-colors duration-300 hover:bg-[#520909]"
            >
              Ir al inicio
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-totto-cream text-[#690d0d] transition-transform duration-500 group-hover:-rotate-45">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </Link>
            <Link
              href="/sabores"
              className="inline-flex items-center rounded-full border-2 border-totto-dark/15 bg-white/70 px-7 py-[0.9rem] text-sm font-bold text-totto-dark transition-colors duration-300 hover:border-totto-dark/30 hover:bg-white"
            >
              Ver los sabores
            </Link>
          </div>

          <p className="mt-8 md:mt-[clamp(0.75rem,3svh,2rem)] text-sm text-totto-dark/60">
            ¿Buscabas algo en especial?{" "}
            <a
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-totto-red underline decoration-totto-red/30 underline-offset-4 hover:decoration-totto-red"
            >
              Escríbenos por WhatsApp
            </a>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute inset-6 rounded-full bg-totto-honey/20 blur-3xl" aria-hidden="true" />
          {/* The photo has a white background; multiply makes it blend into the cream. */}
          <Image
            src="/images/GelatoMain.webp"
            alt="Cono de Totto Gelato caído con su bola de gelato derretida sobre la mesa"
            width={1086}
            height={1024}
            loading="eager"
            sizes="(min-width: 768px) 560px, 80vw"
            className="relative mx-auto h-auto w-full -rotate-3 object-contain mix-blend-multiply md:max-h-[calc(100svh-9rem)] md:w-auto"
          />
        </div>
      </div>
    </main>
  );
}
