"use client";

import { useState } from "react";
import Image from "next/image";
import { sabores, type Sabor } from "@/data/sabores";
import FlavorCard from "@/components/ui/FlavorCard";
import TottoJourney from "@/components/ui/TottoJourney";
import TottoTimeline from "@/components/ui/TottoTimeline";
import journey from "@/components/ui/TottoJourney.module.css";
import FlavorDialog from "./FlavorDialog";
import styles from "./SaboresCatalog.module.css";

const poses = ["sniff", "sit", "play", "sleep", "wave", "stand", "sniff", "wave", "sit"];

const filters: { name: string; pose: string; matches?: (sabor: Sabor) => boolean }[] = [
  { name: "Todos", pose: "stand" },
  { name: "Gelato", pose: "sniff", matches: sabor => sabor.base === "gelato" },
  { name: "Sorbeto", pose: "play", matches: sabor => sabor.base === "sorbeto" },
  { name: "Frutales", pose: "sit", matches: sabor => sabor.grupos.includes("frutales") },
  { name: "Chocolate", pose: "wave", matches: sabor => sabor.grupos.includes("chocolate") },
  {
    name: "De temporada",
    pose: sabores.some(sabor => sabor.estado === "navidad") ? "santa" : "cap",
    matches: sabor => sabor.estado === "navidad" || sabor.estado === "temporal",
  },
];

function CatalogHeader() {
  return (
    <div className={styles.intro}>
      <div aria-hidden="true" className={styles.print}>
        <Image src="/images/local/artesanal.webp" alt="" fill sizes="(min-width: 768px) 210px, 1px"
          className="object-cover" />
      </div>
      <div>
        <p className={styles.eyebrow}>Gelato artesanal</p>
        <h1 className={styles.title}>
          Nuestros{" "}
          <span className="relative inline-block text-totto-red">sabores
            <svg aria-hidden="true" viewBox="0 0 230 24" fill="none" className="absolute top-full left-0 w-full">
              <path d="M3 18Q76 -1 225 9Q137 8 66 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-lg px-3 text-sm leading-relaxed text-balance text-totto-dark/80 sm:text-base lg:mt-10 lg:text-lg">
          Gelatos cremosos y sorbetos de fruta. Los hacemos a diario en la Narvarte.
        </p>
      </div>
      <div aria-hidden="true" className={styles.print}>
        <Image src="/images/local/vaso.webp" alt="" fill sizes="(min-width: 768px) 210px, 1px"
          className="object-cover" />
      </div>
    </div>
  );
}

export default function SaboresCatalog() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Sabor | null>(null);
  const { matches } = filters[active];
  const results = matches ? sabores.filter(matches) : sabores;

  return (
    <main className={`relative min-h-screen overflow-x-clip bg-[#fbf7e6] text-totto-dark ${journey.route}`}>
      <TottoJourney />
      <div className="mx-auto max-w-7xl px-4 pt-10 md:px-8 md:pt-16">
        <CatalogHeader />
        <TottoTimeline
          label="Filtros de catálogo"
          className={styles.filters}
          options={filters}
          active={active}
          onSelect={index => setActive(index === active ? 0 : index)}
        />
      </div>

      <section className="bg-texture-waffle mt-5 border-t border-totto-red/15 pb-20 md:mt-8" aria-label="Catálogo de sabores">
        <div className={`mx-auto px-3 sm:px-6 md:px-8 ${results.length === 3 ? "max-w-5xl" : "max-w-7xl"}`}>
          <div className={styles.toolbar}>
            <p role="status" aria-atomic="true" className="font-condensed text-lg font-bold uppercase sm:text-2xl">
              <span className="text-totto-red">{results.length}</span> {results.length === 1 ? "sabor" : "sabores"}
            </p>
            {results.length > 0 && (
              <button type="button" aria-haspopup="dialog" className={styles.surprise}
                onClick={() => setSelected(results[Math.floor(Math.random() * results.length)])}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <ellipse cx="4" cy="10" rx="2.3" ry="3.2" transform="rotate(-20 4 10)" />
                  <ellipse cx="9" cy="6" rx="2.3" ry="3.3" />
                  <ellipse cx="15" cy="6" rx="2.3" ry="3.3" />
                  <ellipse cx="20" cy="10" rx="2.3" ry="3.2" transform="rotate(20 20 10)" />
                  <path d="M5 18c0-3 4-7 7-7s7 4 7 7c0 5-5 2-7 2s-7 3-7-2Z" />
                </svg>
                Que elija Totto
              </button>
            )}
          </div>
          {sabores.some(sabor => sabor.categoria) && (
            <p className="mb-6 text-sm text-totto-dark/80">
              <strong>Gourmet</strong> · Tradicionales italianos &nbsp; <strong>Top</strong> · Recetas locales innovadoras &nbsp; <strong>Select</strong> · Ediciones especiales
            </p>
          )}
          <div data-totto-catalog className={`${journey.catalog} grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6 ${results.length === 3 ? styles.trio : "lg:grid-cols-4"}`}>
            {results.map((sabor, index) => (
              <FlavorCard key={sabor.id} sabor={sabor} pose={sabor.estado === "navidad" ? "santa" : poses[index % poses.length]} onClick={setSelected} eager={index < 4} />
            ))}
          </div>
          {results.length === 0 && (
            <div className="mx-auto max-w-xl rounded-4xl bg-[#fffdf6] px-6 py-10 text-center shadow-lg shadow-[#690d0d]/5">
              <h2 className="font-condensed text-3xl font-bold uppercase">Sin sabores en esta categoría</h2>
              <p className="mt-3 text-pretty text-totto-dark/80">Por ahora no tenemos sabores con esta etiqueta en el catálogo.</p>
              <button type="button" onClick={() => setActive(0)} className="mt-6 cursor-pointer rounded-full bg-[#690d0d] px-6 py-3 text-sm font-bold text-totto-cream hover:bg-totto-red">
                Ver todos los sabores
              </button>
            </div>
          )}
        </div>
      </section>

      {selected && <FlavorDialog flavors={results} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
    </main>
  );
}
