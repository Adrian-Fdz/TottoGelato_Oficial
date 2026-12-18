import { getImageProps } from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import { orderMessage, whatsappLink } from "@/lib/site";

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
                <span className="inline-block -rotate-2 rounded-3xl bg-[#690d0d] px-[0.36em] pb-[0.08em] pt-[0.14em] tracking-[0.02em] text-totto-cream transition-transform duration-500 hover:rotate-2 hover:scale-105">
                  diferente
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
              <Magnetic>
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#128c7e] px-5 py-[0.9rem] text-sm font-bold text-white shadow-lg shadow-[#128c7e]/25 transition-colors duration-300 hover:bg-[#0e6f64] md:px-6 md:text-base"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.705 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Pedir por WhatsApp
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
  );
}
