import Image from "next/image";
import type { Sabor } from "@/data/sabores";

type FlavorCardProps = {
  sabor: Sabor;
  pose: string;
  onClick: (sabor: Sabor) => void;
  eager?: boolean;
};

export function FlavorLabels({ sabor }: { sabor: Sabor }) {
  return (
    <span className="flex flex-wrap gap-1.5 text-[0.65rem] font-bold tracking-wide uppercase">
      {sabor.estado && (
        <span className="rounded-full bg-[#690d0d] px-2.5 py-1 text-totto-cream">
          {sabor.estado === "nuevo" ? "Nuevo" : "Temporal"}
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
  return (
    <article className="relative">
      <button type="button" aria-label={`Ver detalle de ${sabor.nombre}`} aria-haspopup="dialog"
        onClick={() => onClick(sabor)}
        className="group flex h-full w-full cursor-pointer flex-col rounded-[1.4rem] border border-[#690d0d]/10 bg-[#fffdf6] p-2 text-left shadow-lg shadow-[#690d0d]/5 hover:shadow-xl hover:shadow-[#690d0d]/10 motion-safe:transition-[box-shadow,translate,scale] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:active:scale-[0.98] sm:rounded-[2rem] sm:p-3">
        <span className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-totto-cream-dark sm:rounded-3xl">
          <Image src={sabor.imagen} alt="" fill loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 260px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          <span className="absolute top-2 right-9 left-2"><FlavorLabels sabor={sabor} /></span>
          <span aria-hidden="true" data-totto={pose} className="bottom-1 left-1 max-w-11 sm:max-w-14 xl:max-w-16" />
          <span aria-hidden="true" className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-[#fffdf6] text-[#690d0d] shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-90 sm:top-3 sm:right-3 sm:size-9">
            <svg viewBox="0 0 24 24" className="size-4 sm:size-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </span>
        <span className="flex w-full flex-1 flex-col gap-2 px-1 pt-3 pb-2 sm:px-2 sm:pt-5 sm:pb-3">
          <span className="text-[0.64rem] font-bold tracking-[0.15em] text-totto-red uppercase sm:text-xs">{sabor.base}</span>
          <span className="font-condensed text-[clamp(1.1rem,5vw,1.9rem)] leading-tight font-bold tracking-tight text-balance uppercase transition-colors group-hover:text-totto-red sm:text-2xl xl:text-3xl">
            {sabor.nombre}
          </span>
          <span className="hidden text-sm leading-relaxed text-pretty text-totto-dark/75 sm:block">{sabor.descripcion}</span>
        </span>
      </button>
    </article>
  );
}
