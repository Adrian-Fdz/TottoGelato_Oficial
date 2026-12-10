export default function AnnouncementTicker() {
  const items = [
    "GELATO ARTESANAL",
    "SABORES DE TEMPORADA",
    "HECHO EN CDMX",
    "FRUTA NATURAL",
    "SABORES CON HISTORIA",
  ];
  const itemClass = "flex shrink-0 items-center gap-12 pr-12";

  return (
    <div data-marquee className="marquee-viewport w-full bg-[#690d0d] py-6 border-y border-[#520909] select-none shadow-md relative z-20" role="region" aria-label="Especialidades de Totto Gelato" tabIndex={0}>
      <div className="marquee-track [--marquee-duration:100s] flex w-max items-center text-3xl md:text-5xl lg:text-4xl font-condensed font-bold tracking-[-0.05em] text-totto-cream uppercase">
        <div className={itemClass}>
          {items.map((item) => (
            <span key={item} className="flex items-center gap-12 whitespace-nowrap">
              {item}
              <span className="text-totto-red-light select-none text-2xl md:text-3xl">•</span>
            </span>
          ))}
        </div>
        <div className={`${itemClass} marquee-duplicate`} aria-hidden="true">
          {items.map((item) => (
            <span key={item} className="flex items-center gap-12 whitespace-nowrap">
              {item}
              <span className="text-totto-red-light select-none text-2xl md:text-3xl">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}


