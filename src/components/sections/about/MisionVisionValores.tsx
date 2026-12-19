import Image from "next/image";
import styles from "./About.module.css";

const values = [
  ["Calidad", "Elegimos la fruta en su punto y hacemos el gelato en lotes pequeños."],
  ["Innovación", "Probamos combinaciones nuevas con lo que nos trae cada temporada."],
  ["Pasión", "Hacemos el gelato a mano y le damos a cada mezcla el tiempo que necesita."],
  ["Responsabilidad", "Buscamos cuidar los recursos del taller y apoyar a la comunidad que nos rodea."],
];

const memories = [
  { src: "vaso", alt: "Dos sabores de gelato en el vaso de Totto", angle: "-rotate-6 translate-y-[8%]" },
  { src: "entrada", alt: "Un cliente elige su gelato en la Narvarte", angle: "rotate-2" },
  { src: "compartir", alt: "Un cono y un vaso de Totto para compartir", angle: "rotate-6 translate-y-[10%]" },
];

export default function MisionVisionValores() {
  return (
    <section id="barrio" className="snap-section mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
      <div className="text-center" data-reveal>
        <p className={styles.eyebrow}>Nuestra filosofía</p>
        <h2 className={styles.title}>Gelato con <span className="text-totto-red">sello propio</span></h2>
      </div>
      <div className="relative mx-auto mt-20 mb-14 max-w-5xl md:mt-28 md:mb-24">
        <span aria-hidden="true" data-totto="play" className="bottom-[98%] left-[48%] max-w-16 lg:max-w-28" />
        <div className="grid grid-cols-[1fr_1.6fr_1fr] gap-1 md:gap-4" data-reveal-stagger>
          {memories.map(({ src, alt, angle }) => (
            <div key={src} className="relative hover:z-10">
              <div className={`relative h-full min-h-32 overflow-hidden rounded-xl border-4 border-[#fffdf5] shadow-lg shadow-[#690d0d]/15 motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105 motion-safe:hover:rotate-0 md:min-h-64 md:rounded-3xl md:border-8 ${angle}`}>
                <Image src={`/images/local/${src}.webp`} fill alt={alt} sizes="(min-width: 1024px) 430px, 44vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 text-base leading-relaxed text-pretty text-totto-dark/80 md:grid-cols-2 md:gap-16 md:text-lg" data-reveal>
        <p>
          <strong className="text-totto-dark">Nuestra misión</strong> es hacer un gelato que sepa
          a lo que lleva. Ponemos el mismo cuidado en elegir la fruta que en escucharte
          frente a la vitrina y ayudarte a encontrar tu sabor.
        </p>
        <p>
          <strong className="text-totto-dark">Nuestra visión</strong> es crecer junto con nuestro
          equipo y llevar Totto a más lugares de México, con la misma dedicación al oficio
          y el trato cercano que nos distingue en la Narvarte.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-5xl md:mt-20">
        <h3 className={styles.eyebrow} data-reveal>Nuestros valores</h3>
        <dl className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
          {values.map(([name, detail]) => (
            <div key={name} className="group border-t border-totto-red/25 pt-5 pb-4">
              <dt className="font-condensed text-2xl font-bold uppercase group-hover:text-totto-red motion-safe:transition-[color,translate] motion-safe:group-hover:-translate-y-1 lg:text-3xl">
                {name}
              </dt>
              <dd className="mt-2 leading-relaxed text-totto-dark/75">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
