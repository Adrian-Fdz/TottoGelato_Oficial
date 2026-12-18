import { getImageProps } from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";

const heroImage = { alt: "", sizes: "100vw" };
const { props: desktopImage } = getImageProps({
  ...heroImage,
  src: "/images/Hero.webp",
  width: 1633,
  height: 700,
});
const { props: mobileImage } = getImageProps({
  ...heroImage,
  src: "/images/HeroMobile.webp",
  width: 1450,
  height: 1920,
  loading: "eager",
  fetchPriority: "high",
});

export default function Hero() {
  return (
    <section className="relative flex w-full min-h-[720px] md:min-h-[420px] md:h-[min(44.25vw,calc(100svh-4.875rem))] max-h-[720px] items-start md:items-center overflow-hidden border-b border-totto-red/10">
        <picture className="absolute inset-0 z-0">
            <source
              media="(min-width: 48rem)"
              srcSet={desktopImage.srcSet}
              sizes={desktopImage.sizes}
              width={desktopImage.width}
              height={desktopImage.height}
            />
            <img
              {...mobileImage}
              alt=""
              className="h-full w-full object-cover object-center md:object-[right_100%]"
            />
          </picture>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-16 md:px-8 md:pt-0">
          <div className="max-w-4xl">
            <p className="mb-6 flex items-center md:mb-[clamp(0.75rem,3svh,1.5rem)] gap-3 text-sm font-semibold italic tracking-wide text-totto-red-dark md:text-base">
              <span aria-hidden="true" className="h-px w-10 bg-totto-red-dark/50" />
              De Florencia a la Narvarte
            </p>

            <h1
              className="font-condensed text-[clamp(2.35rem,6vw,6rem)] md:text-[clamp(2.35rem,min(6vw,11.5svh),6rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-totto-dark"
            >
              <span className="block">Gelato artesanal{" "}</span>
              <span className="mt-[0.1em] block">
                hecho{" "}
              </span>
              <span className="mt-[0.06em] block">
                <span className="relative inline-block">
                  <span className="inline-block -rotate-2 rounded-3xl bg-[#690d0d] px-[0.36em] pb-[0.08em] pt-[0.14em] tracking-[0.02em] text-totto-cream transition-transform duration-500 hover:rotate-2 hover:scale-105">
                    diferente
                  </span>
                  <span aria-hidden="true" data-totto="stand" className="bottom-0 left-[106%]" />
                </span>
              </span>
            </h1>

            {/* TODO: validar el claim "sin conservadores" antes de seguir publicandolo. */}
            <p
              className="mt-7 hidden max-w-md text-lg leading-relaxed text-totto-dark md:mt-[clamp(0.75rem,3svh,1.75rem)] md:block"
            >
              Recetas tradicionales italianas hechas cada día a mano, con fruta fresca local y sin conservadores artificiales.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2 md:mt-[clamp(0.875rem,4svh,2.25rem)] md:gap-3">
              <Magnetic>
                <Link
                  href="/sabores"
                  className="group inline-flex items-center gap-2 rounded-full md:gap-3 bg-[#690d0d] py-2 pl-5 pr-2 text-sm font-bold md:pl-7 md:text-base text-totto-cream shadow-xl shadow-[#690d0d]/25 transition-colors duration-300 hover:bg-[#520909]"
                >
                  Nuestros sabores
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-totto-cream text-[#690d0d] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-45deg]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/#encuentranos"
                  className="inline-flex items-center rounded-full border-2 border-totto-dark/15 bg-white/70 px-5 py-[0.9rem] text-sm font-bold md:px-7 md:text-base text-totto-dark backdrop-blur-sm transition-colors duration-300 hover:border-totto-dark/30 hover:bg-white"
                >
                  Cómo llegar
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
        <span aria-hidden="true" data-totto="sit" className="bottom-0 left-[13%] md:hidden" />
      </section>
  );
}
