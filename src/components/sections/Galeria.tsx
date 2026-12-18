import Image from "next/image";

type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export default function Galeria() {
  // Every photo appears once across both rows. The flavor shots come from the
  // catalog, so they are 800 x 800.
  const flavor = (slug: string, nombre: string): GalleryItem => ({
    src: `/images/helados/catalogo/${slug}.webp`,
    alt: `Gelato de ${nombre} en vaso de Totto Gelato`,
    width: 800,
    height: 800,
  });

  const row1: GalleryItem[] = [
    { src: "/images/jj.webp", alt: "Gelato de frambuesa con frambuesas frescas en vaso de Totto Gelato", width: 1122, height: 1402 },
    { src: "/images/Hero.webp", alt: "Vasos, cono y tarro de Totto Gelato con gelato de chocolate, vainilla y frutos rojos", width: 1633, height: 700 },
    { src: "/images/GelatoMain.webp", alt: "Cono de Totto con una bola de gelato de vainilla derretida sobre la mesa", width: 1086, height: 1024 },
    { src: "/images/galeria_manos_gelato.webp", alt: "Cono y vaso de gelato Totto: gelato para tu alma", width: 720, height: 900 },
    { src: "/images/galeria_gelato_huella.webp", alt: "Gelato con huellita de chocolate sobre cono", width: 675, height: 900 },
    flavor("nutella", "Nutella"),
  ];

  const row2: GalleryItem[] = [
    { src: "/images/galeria_perro_totto.webp", alt: "Totto, el san bernardo de la casa, con su peluche", width: 707, height: 900 },
    flavor("tiramisu", "Tiramisú"),
    flavor("creme-brulee", "Crème Brûlée"),
    flavor("fresa", "Fresa"),
    flavor("mango", "Mango"),
    { src: "/images/galeria_cobertura_ferrero.webp", alt: "Gelato con cobertura de Ferrero, desde Florencia a la Narvarte", width: 720, height: 900 },
  ];

  // Both marquee rows render each list twice so the loop is seamless. The
  // duplicate copy is hidden from assistive tech and its images are decorative.
  const renderRow = (
    items: GalleryItem[],
    rowKey: string,
    sizeClasses: string,
    duplicate: boolean
  ) =>
    items.map((item, idx) => (
      <div
        key={`${rowKey}-${idx}`}
        className="group relative shrink-0 overflow-hidden rounded-3xl border border-[#520909] shadow-md transition-all duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hover:border-totto-cream/30 hover:shadow-xl"
      >
        <Image
          src={item.src}
          alt={duplicate ? "" : item.alt}
          aria-hidden={duplicate || undefined}
          width={item.width}
          height={item.height}
          sizes="(min-width: 768px) 288px, 224px"
          className={`${sizeClasses} w-auto object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-105`}
        />
      </div>
    ));

  return (
    <section id="galeria" className="snap-section py-20 bg-gradient-to-br from-[#801414] via-[#690d0d] to-[#450505] border-t border-[#520909] relative overflow-hidden">
      {/* Subtle background texture grid */}
      <div className="absolute inset-0 bg-texture opacity-40 pointer-events-none" />

      <div className="relative z-10 w-full">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 px-6" data-reveal>
          <span className="text-totto-cream font-bold uppercase tracking-widest text-xs">
            Galería
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Momentos Totto Gelato
          </h2>
          <p className="mt-4 text-base md:text-lg text-totto-cream/80">
            Sabor artesanal que entra por los ojos.
          </p>
        </div>

        {/* Dual Marquee Container */}
        <div className="relative space-y-4">
          <span aria-hidden="true" data-totto="play" className="bottom-[calc(100%-1rem)] left-[18%] m-0 max-w-24" />

          {/* Row 1: Top Row - Taller - Scrolls Left */}
          <div data-marquee className="marquee-viewport w-full select-none relative py-4" role="region" aria-label="Fotos del taller" tabIndex={0}>
            <div className="marquee-track flex w-max items-center">
              <div className="flex shrink-0 items-center gap-6 pr-6">
                {renderRow(row1, "row1-a", "h-56 md:h-72", false)}
              </div>
              <div className="marquee-duplicate flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
                {renderRow(row1, "row1-b", "h-56 md:h-72", true)}
              </div>
            </div>
          </div>

          {/* Row 2: Bottom Row - Shorter - Scrolls Right */}
          <div data-marquee className="marquee-viewport w-full select-none relative py-4" role="region" aria-label="Fotos de Totto Gelato" tabIndex={0}>
            <div className="marquee-track marquee-track-reverse flex w-max items-center">
              <div className="flex shrink-0 items-center gap-6 pr-6">
                {renderRow(row2, "row2-a", "h-40 md:h-52", false)}
              </div>
              <div className="marquee-duplicate flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
                {renderRow(row2, "row2-b", "h-40 md:h-52", true)}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
