"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import AllergenIcon from "@/components/ui/AllergenIcon";
import { FlavorLabels } from "@/components/ui/FlavorCard";
import { setScrollLocked } from "@/components/ui/SmoothScroll";
import type { Sabor } from "@/data/sabores";
import styles from "./SaboresCatalog.module.css";

type Props = {
  flavors: Sabor[];
  selected: Sabor;
  onSelect: (sabor: Sabor) => void;
  onClose: () => void;
};

export default function FlavorDialog({ flavors, selected, onSelect, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const index = flavors.indexOf(selected);
  const step = (delta: number) => onSelect(flavors[(index + delta + flavors.length) % flavors.length]);

  useEffect(() => {
    ref.current?.showModal();
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="modal-title" className={styles.dialog} onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) ref.current?.close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <div data-lenis-prevent className="grid max-h-[90svh] overflow-y-auto overscroll-contain md:grid-cols-2">
        <button type="button" aria-label="Cerrar" className={styles.close} onClick={() => ref.current?.close()}>×</button>
        <div className="relative aspect-square max-h-[36svh] min-h-44 w-full overflow-hidden bg-[#af0009] md:aspect-auto md:h-full md:max-h-none md:min-h-96">
          <Image key={selected.id} src={selected.imagen} alt={`${selected.base} de ${selected.nombre}`}
            fill className="object-cover motion-safe:animate-fade-in" sizes="(min-width: 768px) 440px, 90vw" />
          <div className="absolute top-4 left-4"><FlavorLabels sabor={selected} /></div>
        </div>
        <div className="flex flex-col justify-between gap-5 p-5 md:px-7 md:pt-14 md:pb-8 lg:px-9">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-xs font-bold tracking-[0.2em] text-totto-red uppercase">{selected.base}</p>
            <h2 id="modal-title" className="mt-2 font-condensed text-4xl leading-none font-bold tracking-tight uppercase md:text-5xl">
              {selected.nombre}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-pretty md:text-base">{selected.descripcion}</p>
            <div className="mt-4 border-t border-dashed border-totto-red/30 pt-4">
              <h3 id="allergens-title" className="text-xs font-bold tracking-widest text-totto-red uppercase">Alérgenos</h3>
              <ul aria-labelledby="allergens-title" className="mt-3 flex flex-wrap gap-2">
                {selected.alergenos.map(allergen => (
                  <li key={allergen} className="flex items-center gap-1.5 rounded-full border border-[#ead9bf] bg-[#fff6df] py-1 pr-3 pl-1.5 text-[0.8125rem] font-semibold">
                    <AllergenIcon allergen={allergen} />
                    {allergen}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {flavors.length > 1 && (
            <div className={styles.controls}>
              <button type="button" aria-label="Sabor anterior" onClick={() => step(-1)}>←</button>
              <span>{index + 1} / {flavors.length}</span>
              <button type="button" aria-label="Sabor siguiente" onClick={() => step(1)}>→</button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
