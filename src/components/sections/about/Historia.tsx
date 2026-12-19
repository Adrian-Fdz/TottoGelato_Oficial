import Image from "next/image";

export default function Historia() {
  return (
    <section id="historia" className="snap-section mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
      <div className="relative" data-reveal>
        <span data-totto="sit" aria-hidden="true" className="bottom-full left-[14%] max-w-20 lg:max-w-28" />
        <div className="group grid gap-4 rounded-[2rem] bg-[#fffdf6] p-3 shadow-xl shadow-[#690d0d]/10 md:grid-cols-[1fr_1.15fr] md:p-5">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl md:aspect-auto">
            <Image src="/images/local/bienvenida.webp" alt="La vitrina y el letrero de Totto en la Narvarte"
              fill sizes="(min-width: 1280px) 540px, (min-width: 768px) 44vw, 92vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
          </div>
          <div className="p-4 pb-8 md:p-6 lg:p-12">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-dashed border-totto-red/30 pb-5">
              <p className="text-xs font-semibold tracking-widest text-totto-red uppercase">Italia &nbsp; → &nbsp; México</p>
              <Image src="/images/florencia_stamp_badge.webp" width={84} height={84} alt="Desde Florencia, artesanal"
                className="w-16 rotate-12 rounded-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0 lg:w-20" />
            </div>
            <h2 className="font-condensed text-4xl leading-none font-bold tracking-tight uppercase lg:text-6xl">
              De Florencia<br />a la <span className="text-totto-red">Narvarte</span>
            </h2>
            <p className="mt-6 leading-relaxed text-pretty text-totto-dark/80 lg:text-lg">
              En Florencia aprendimos a hacer gelato. Nos fascinaba cómo una cucharada
              podía tener una textura tan sedosa y saber tanto a la fruta que llevaba.
            </p>
            <p className="mt-4 leading-relaxed text-pretty text-totto-dark/80 lg:text-lg">
              De vuelta en la Ciudad de México abrimos nuestro taller en la Vértiz Narvarte.
              Hoy, en la misma vitrina, el pistache de Sicilia comparte espacio con el mango
              de temporada de nuestros mercados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
