import Image from "next/image";
import type { Sabor } from "@/data/sabores";
import styles from "./FlavorCard.module.css";

type FlavorCardProps = {
  sabor: Sabor;
  pose: string;
  onClick: (sabor: Sabor) => void;
  eager?: boolean;
};

function Snowflake() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4.2 10.5l3.1-.4.6-3M19.8 13.5l-3.1.4-.6 3M4.2 13.5l3.1.4.6 3M19.8 10.5l-3.1-.4-.6-3" />
    </svg>
  );
}

function Holly() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path fill="#5fae7d" d="M11 13C8 13 5 11 3 7c2 .4 3-.6 3.4-2 1 2 3 3 4.6 3.2-.6 1.6-.6 3.4 0 4.8Zm2 0c3 0 6-2 8-6-2 .4-3-.6-3.4-2-1 2-3 3-4.6 3.2.6 1.6.6 3.4 0 4.8Z" />
      <circle cx="12" cy="15" r="2.6" fill="#e53935" /><circle cx="9" cy="17.5" r="2.2" fill="#e53935" /><circle cx="15" cy="17.5" r="2.2" fill="#e53935" />
    </svg>
  );
}

const estados = {
  navidad: { text: "Navidad", icon: <Snowflake />, className: "bg-[#e6b85c] text-[#17402f]" },
  nuevo: { text: "Nuevo", icon: <Holly />, className: "bg-[#1f5a3f] text-totto-cream" },
  temporal: { text: "Temporal", icon: null, className: "bg-[#690d0d] text-totto-cream" },
};

export function FlavorLabels({ sabor }: { sabor: Sabor }) {
  return (
    <span className="flex flex-wrap gap-1.5 text-[0.65rem] font-bold tracking-wide uppercase">
      {sabor.estado && (
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 shadow-sm max-[23rem]:gap-0.5 max-[23rem]:px-1.5 [&_svg]:size-3.5 ${estados[sabor.estado].className}`}>
          {estados[sabor.estado].icon}
          {estados[sabor.estado].text}
        </span>
      )}
      {sabor.categoria && (
        <span className="rounded-full bg-totto-cream px-2.5 py-1 text-totto-red">{sabor.categoria}</span>
      )}
      {sabor.etiquetas.map(tag => (
        <span key={tag} className="rounded-full bg-white px-2.5 py-1 text-totto-dark">
          {tag === "sin-azucar" ? "Sin azúcar" : tag}
        </span>
      ))}
    </span>
  );
}

export default function FlavorCard({ sabor, pose, onClick, eager = false }: FlavorCardProps) {
  const navidad = sabor.estado === "navidad";
  const festive = navidad || sabor.estado === "nuevo";
  const surface = navidad
    ? styles.navidad
    : "border-[#690d0d]/10 bg-[#fffdf6] shadow-lg shadow-[#690d0d]/5 hover:shadow-xl hover:shadow-[#690d0d]/10";
  return (
    <article className="relative">
      <button type="button" aria-label={`Ver detalle de ${sabor.nombre}`} aria-haspopup="dialog"
        onClick={() => onClick(sabor)}
        className={`group flex h-full w-full cursor-pointer flex-col rounded-[1.4rem] border p-2 text-left motion-safe:transition-[box-shadow,translate,scale] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.98] sm:rounded-4xl sm:p-3 ${surface}`}>
        <span className={`relative block aspect-square w-full overflow-hidden rounded-2xl bg-totto-cream-dark sm:rounded-3xl ${styles.photo}`}>
          <Image src={sabor.imagen} alt="" fill loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 260px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          {festive && <span aria-hidden="true" className={styles.cane} />}
          <span className="absolute top-2 right-9 left-2"><FlavorLabels sabor={sabor} /></span>
          <span aria-hidden="true" data-totto={pose} className="bottom-1 left-1 max-w-11 sm:max-w-14 xl:max-w-16" />
          <span aria-hidden="true" className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-[#fffdf6] text-[#690d0d] shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-90 sm:top-3 sm:right-3 sm:size-9">
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </span>
        <span className="flex w-full flex-1 flex-col gap-2 px-1 pt-3 pb-2 sm:px-2 sm:pt-5 sm:pb-3">
          <span className={`text-[0.64rem] font-bold tracking-[0.15em] text-totto-red uppercase sm:text-xs ${styles.base}`}>{sabor.base}</span>
          <span className={`font-condensed text-[clamp(1.1rem,5vw,1.9rem)] leading-tight font-bold tracking-tight text-balance uppercase transition-colors group-hover:text-totto-red sm:text-2xl xl:text-3xl ${styles.name}`}>
            {sabor.nombre}
          </span>
          <span className={`hidden text-sm leading-relaxed text-pretty text-totto-dark/75 sm:block ${styles.desc}`}>{sabor.descripcion}</span>
          {navidad && <span className={styles.seal}><Snowflake />Edición navideña</span>}
        </span>
      </button>
    </article>
  );
}
