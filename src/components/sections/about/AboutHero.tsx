import { getImageProps } from "next/image";
import PetTotto from "./PetTotto";
import styles from "./About.module.css";

const portrait = {
  alt: "Totto, nuestro San Bernardo, con su gorra junto a un vaso de gelato",
  sizes: "(min-width: 1280px) 1216px, 100vw",
};
const { props: desktop } = getImageProps({
  ...portrait,
  src: "/images/totto-historia.webp",
  width: 1914,
  height: 822,
});
const { props: mobile } = getImageProps({
  ...portrait,
  src: "/images/totto-historia-mobile.webp",
  width: 941,
  height: 1672,
  loading: "eager",
  fetchPriority: "high",
});

export default function AboutHero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 text-center md:px-8 md:pt-12">
      <p className={styles.eyebrow}>Nuestra historia</p>
      <h1 className={styles.headline}>
        Todo empezó <br className="sm:hidden" />con{" "}
        <span className="relative inline-block text-totto-red">
          Totto
          <svg className="absolute top-full left-0 w-full" viewBox="0 0 230 24" fill="none" aria-hidden="true">
            <path d="M3 18Q76 -1 225 9Q137 8 66 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span aria-hidden="true" data-totto="wave" className="bottom-0 left-[107%] max-w-[0.82em]" />
        </span>
      </h1>

      <div className={styles.cover}>
        <picture className="absolute inset-0">
          <source media="(min-width: 48rem)" srcSet={desktop.srcSet} sizes={portrait.sizes} width={desktop.width} height={desktop.height} />
          <img {...mobile} alt={portrait.alt} className="size-full object-cover object-bottom md:object-center" />
        </picture>
        <p className={styles.intro}>
          Antes de aparecer en los vasos, Totto ya era <span className="text-[#8f1f1f]">parte de la familia.</span>
        </p>
        <svg viewBox="0 0 196 112" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true" className="pointer-events-none absolute top-[58%] left-[24%] hidden w-[13%] -rotate-6 text-[#690d0d] md:block">
          <path className={styles.doodle} d="M8 92C28 51 86 15 102 41C119 68 67 83 68 48C69 6 156 18 181 62M153 55L182 64L180 37"/>
        </svg>
        <PetTotto />
      </div>

      <nav aria-label="En esta página" className={styles.index}>
        <a href="#album-totto">El álbum</a>
        <a href="#historia">El origen</a>
        <a href="#metodo-artesanal">El taller</a>
        <a href="#barrio">Filosofía</a>
      </nav>
    </section>
  );
}
