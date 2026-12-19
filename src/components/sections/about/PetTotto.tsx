"use client";

import { useEffect, useState } from "react";
import { burst } from "@/lib/burst";
import styles from "./About.module.css";

export default function PetTotto() {
  const [pets, setPets] = useState(0);

  useEffect(() => {
    if (!pets) return;
    const timer = window.setTimeout(() => setPets(0), 1600);
    return () => window.clearTimeout(timer);
  }, [pets]);

  return (
    <button
      type="button"
      aria-label="Acariciar a Totto"
      className={styles.pet}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.detail ? event.clientX : rect.left + rect.width / 2;
        const y = event.detail ? event.clientY : rect.top + rect.height / 2;
        burst(x, y, { kind: pets % 2 ? "paw" : "heart", count: 8, spread: 80 });
        setPets((count) => count + 1);
      }}
    >
      <span aria-live="polite" data-show={pets > 0}>
        {pets ? (pets % 2 ? "¡Guau!" : "¡Otra caricia!") : "Acaríciame"}
      </span>
    </button>
  );
}
