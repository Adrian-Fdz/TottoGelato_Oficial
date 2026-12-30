import type { ReactNode } from "react";
import type { Alergeno } from "@/data/sabores";

const icons: Record<Alergeno, ReactNode> = {
  Leche: (
    <>
      <path fill="#fff" d="M11 6h10v5l3 5v11q0 2-2 2H10q-2 0-2-2V16l3-5Z" />
      <rect fill="#df6256" x="10" y="3" width="12" height="4" rx="1.5" />
      <path fill="#a5d9e6" d="M8 16h16v9H8z" />
      <path fill="#fff" d="M16 17q-5.5 6.5 0 7 5.5-.5 0-7Z" strokeWidth="0.9" />
    </>
  ),
  Trigo: (
    <g fill="#f5c35b" transform="rotate(30 16 16)">
      <path fill="none" d="M16 31V10" />
      <path d="M16 11Q10 7 16 1q6 6 0 10Z" />
      <path d="M16 17q-7 0-7-8 7 1 7 8Zm0 0q7 0 7-8-7 1-7 8Zm0 8q-7 0-7-8 7 1 7 8Zm0 0q7 0 7-8-7 1-7 8Z" />
    </g>
  ),
  Soya: (
    <>
      <path fill="#a3c56a" d="M3 23Q5 12 17 7q5-3 10-1l3-2-1 5q-1 6-7 8-2 5-8 5-4 5-11 3Z" />
      <g fill="#ecf2a5" strokeWidth="0.9">
        <circle cx="9" cy="20" r="3" /><circle cx="16" cy="15.5" r="3" /><circle cx="23" cy="11" r="3" />
      </g>
    </>
  ),
  Huevo: (
    <>
      <path fill="#fff" d="M6 19C6 12 11 3 16 3s10 9 10 16a10 10 0 1 1-20 0Z" />
      <circle cx="16" cy="19" r="5.5" fill="#ffbc37" />
      <path d="m14 17 1-1" strokeWidth="0.9" />
    </>
  ),
  Gluten: (
    <>
      <path fill="#edaa50" d="M7 8h13q9 0 9 7 0 3-3 4v6H13V15Z" />
      <path fill="#ffdf96" d="M6 25v-6C-1 15 4 8 12 8s13 7 6 11v6Z" />
      <path d="M8 14h.5m6 2h.5m-4 5h.5" strokeWidth="1" />
    </>
  ),
  Almendra: (
    <>
      <path fill="#dc965e" d="M23 3C28 13 26 23 19 27 7 34 2 18 11 10q4-4 12-7Z" />
      <path d="M19 10q-7 6-8 12m10-8q-1 6-5 10" strokeWidth="0.95" />
    </>
  ),
  Avellana: (
    <>
      <path fill="#94b569" d="M16 10Q8 11 6 4q8-1 10 6 3-8 11-7-2 8-11 7Z" />
      <path fill="#c48049" d="M16 8C12 12 5 11 5 20c0 12 22 12 22 0 0-8-8-9-11-12Z" />
      <path fill="#ffe0a4" d="M6 24q10-6 20 0c-2 6-18 6-20 0Z" />
      <path d="m12 15-2 3" strokeWidth="0.95" />
    </>
  ),
  Cacahuate: (
    <g transform="rotate(38 16 16)">
      <path fill="#f0be73" d="M16 2c5 0 8 5 6 10q-2 4 0 7c4 6-1 11-6 11S6 25 10 19q2-3 0-7C8 7 11 2 16 2Z" />
      <path strokeWidth="0.9" d="M13 8h6m-6 4h6m-6 9h6m-6 4h6M16 6v8m0 5v8" />
    </g>
  ),
  Nuez: (
    <>
      <path fill="#dca365" d="M16 6C13 2 7 6 8 10q-7 2-4 9-1 6 5 6 3 5 7 1 4 4 7-1 6 0 5-6 3-7-4-9 1-8-8-4Z" />
      <path strokeWidth="0.95" d="M16 6v20M8 10q5 0 4 5m12-5q-5 0-4 5M9 25q0-6 3-6m11 6q0-6-3-6M4 19l3-2m21 2-3-2" />
    </>
  ),
  "Frutos secos": (
    <>
      <path fill="#d99151" d="M15 3C3 7 1 20 9 21s10-10 6-18Z" />
      <path d="m12 10-3 6" strokeWidth="0.95" />
      <path fill="#a4c26f" d="M23 20q-8-6 1-14 8 7-1 14Z" />
      <path fill="#b97040" d="M18 12c-2 3-8 4-8 10 0 9 17 9 17 0 0-6-6-7-9-10Z" />
      <path fill="#ffdda2" d="M11 25q8-5 15 0-7 8-15 0Z" />
    </>
  ),
  Pistache: (
    <g transform="rotate(28 16 16)">
      <ellipse fill="#a1bc55" cx="16" cy="15" rx="7" ry="12" />
      <path fill="#ffe9b5" d="M16 29C3 27 5 10 10 5l6 24ZM16 29C29 27 27 10 22 5Z" />
    </g>
  ),
  "Nuez de la India": (
    <path fill="#f9d995" d="M7 24C0 13 8 3 17 4c11 0 16 14 6 15-4 0-4-5-7-4-5 2 3 7-1 11q-4 4-8-2Z" />
  ),
  Coco: (
    <g transform="rotate(-18 16 16)">
      <path fill="#915537" d="M3 13a13 14 0 0 0 26 0Z" />
      <ellipse fill="#fff" cx="16" cy="13" rx="13" ry="7" />
      <ellipse fill="#d8edf3" cx="16" cy="13" rx="7" ry="3" strokeWidth="0.9" />
    </g>
  ),
  "Ajonjolí": (
    <g fill="#f9db98">
      <path d="M14 3Q1 8 6 14t8-11Zm7 4q-5 15 3 14t-3-14Zm-3 12Q2 19 8 26t10-7Z" />
    </g>
  ),
  Sulfitos: (
    <>
      <path fill="#fff" d="M11 4h10m-8 0v9L4 25q-1 3 2 3h20q3 0 2-3l-9-12V4" />
      <path fill="#e7b0bb" d="M4 25l5-7q5-2 8 0l7 1 4 6q1 3-2 3H6q-3 0-2-3Z" />
      <path d="M12 23h.5m6-2h.5" strokeWidth="0.95" />
    </>
  ),
  Mostaza: (
    <>
      <path fill="#ffca35" d="M14 3h4l1 6q5 2 4 8l2 9q0 3-3 3H10q-3 0-3-3l2-9q-1-6 4-8Z" />
      <rect fill="#c0603f" x="11" y="8" width="10" height="4" rx="1" />
      <circle fill="#fff9d7" cx="16" cy="21" r="4" />
    </>
  ),
  Apio: (
    <>
      <path fill="#a0c678" d="M13 29 6 12l5-2 5 11 5-11 5 2-7 17Z" />
      <path fill="#a0c678" d="M11 13Q1 15 3 8q0-4 5-2 4-6 8 1 4-7 8-1 5-2 5 2 2 7-8 5l-5 8Z" />
      <path d="M16 9v12" strokeWidth="0.95" />
    </>
  ),
  Altramuz: (
    <>
      <ellipse fill="#fbd267" cx="11" cy="12" rx="8" ry="7" /><ellipse fill="#fbd267" cx="21" cy="21" rx="8" ry="7" />
      <path d="M7 11q0-3 4-3m6 12q0-3 4-3" strokeWidth="0.95" />
    </>
  ),
  Pescado: (
    <>
      <path fill="#93cbd4" d="M3 16Q12 2 24 14l5-5v14l-5-5Q12 30 3 16Z" />
      <path d="M9 15h.5m4-6q5 7 0 14" strokeWidth="0.95" />
    </>
  ),
  "Crustáceos": (
    <>
      <path fill="#fc9974" d="M18 4C31 5 32 25 17 26l-6 3 1-5-5-4 8 1q9-2 2-7H4Q2 4 18 4Z" />
      <path d="M9 10h.5M19 14l4-7m-2 10 7-1m-10 5 4 4" strokeWidth="0.95" />
    </>
  ),
  Moluscos: (
    <>
      <path fill="#efb8aa" d="M12 22v6h8v-6M12 25C2 17 0 10 6 10q1-6 6-4 4-6 8 0 5-2 6 4c6 0 4 7-6 15Z" />
      <path d="M9 12l5 10m2-13v13m7-10-5 10" strokeWidth="0.95" />
    </>
  ),
};

export default function AllergenIcon({ allergen }: { allergen: Alergeno }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      width="28"
      height="28"
      className="shrink-0"
      fill="none"
      fillOpacity="0.28"
      stroke="#542f23"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[allergen]}
    </svg>
  );
}

