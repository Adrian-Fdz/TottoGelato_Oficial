import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import styles from "./About.module.css";

export default function AboutCTA() {
  return (
    <section className="snap-section bg-texture-waffle border-t border-totto-red/10 px-6 pt-24 pb-20 text-center md:pt-32 md:pb-28">
      <div data-reveal>
        <h2 className={`relative ${styles.title}`}>
          <span data-totto="wave" aria-hidden="true" className="bottom-full left-1/2 max-w-16 -translate-x-1/2 lg:max-w-24" />
          Nos vemos en <span className="inline-block text-totto-red">la Narvarte</span>
        </h2>
        <p className="mt-6 leading-relaxed text-balance md:text-lg">
          San Borja 1405, Vértiz Narvarte, CDMX.<br />
          Todos los días del mediodía a las 8 de la noche.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <Link href="/#encuentranos" className={styles.primary}>
              Cómo llegar <span aria-hidden="true" className={styles.arrow}>→</span>
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/sabores" className={styles.secondary}>Ver sabores</Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
