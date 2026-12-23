"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import styles from "./Encuentranos.module.css";

const street = "San Borja 1405";
const neighborhood = "Col. Vértiz Narvarte, CDMX";
const address = `${street}, ${neighborhood}`;
const destination = encodeURIComponent(`Totto Gelato, ${address}`);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=ChIJVydg0hL_0YURlzOubR7BlFU`;
const place = "https://www.google.com/maps/place/totto+gelato/data=!4m2!3m1!1s0x85d1ff12d2602757:0x5594c11e6dae3397";
const photos = [
  { src: "/images/local_mostrador.webp", label: "El local", alt: "Mostrador y vitrinas de Totto Gelato en la Narvarte" },
  { src: "/images/local/vitrina.webp", label: "La vitrina", alt: "Gelatos de pistache, chocolate y otros sabores en la vitrina" },
  { src: "/images/local/artesanal.webp", label: "El gelato", alt: "Cono de gelato con una huellita de chocolate frente al mostrador" },
];

function StoreStatus() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const localHour = new Intl.DateTimeFormat("es-MX", {
      timeZone: "America/Mexico_City",
      hour: "2-digit",
      hourCycle: "h23",
    });
    const update = () => {
      const hour = Number(localHour.format(new Date()));
      setOpen(hour >= 12 && hour < 20);
    };
    update();
    const interval = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <span role="status" className={styles.status} data-open={open}>
      {open === null ? "Hora CDMX" : open ? "Abierto ahora" : "Cerrado ahora"}
    </span>
  );
}

function CopyAddress() {
  const [message, setMessage] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("Dirección copiada");
    } catch {
      setMessage("Selecciona la dirección para copiarla");
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setMessage(""), 2500);
  }

  return (
    <button className={styles.copy} type="button" onClick={copy} aria-label="Copiar dirección" title="Copiar dirección">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
      </svg>
      <span role="status">{message}</span>
    </button>
  );
}

function StoreGallery() {
  const [index, setIndex] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (step: number) => setIndex(previous => (previous + step + photos.length) % photos.length);

  return (
    <div className={styles.gallery} role="group" aria-label="Fotos y mapa de la heladería"
      onKeyDown={event => {
        if (showMap) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <span aria-hidden="true" data-totto="cap" className={styles.dog} />
      <div className={styles.frame} data-map={showMap}>
        <div className={styles.media}>
          {showMap ? (
            <iframe
              title="Mapa de Totto Gelato en San Borja 1405"
              src={`https://maps.google.com/maps?q=${destination}&z=16&output=embed`}
              className="size-full border-0"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <div className={styles.slides}
              onTouchStart={event => {
                const touch = event.touches[0];
                start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchEnd={event => {
                if (!start.current) return;
                const touch = event.changedTouches[0];
                const dx = touch.clientX - start.current.x;
                const dy = touch.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
              }}>
              {photos.map((photo, i) => (
                <Image key={photo.src} src={photo.src} alt={photo.alt} fill aria-hidden={i !== index}
                  sizes="(min-width: 1200px) 590px, (min-width: 960px) 48vw, (min-width: 640px) 580px, 94vw" />
              ))}
            </div>
          )}
        </div>
        <div className={styles.bar}>
          {showMap ? (
            <a href={place} target="_blank" rel="noopener noreferrer" className={styles.externalMap}>
              Google Maps <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className={styles.controls}>
              <button type="button" onClick={() => move(-1)} aria-label="Foto anterior">←</button>
              <span aria-live="polite" aria-atomic="true">{photos[index].label}</span>
              <button type="button" onClick={() => move(1)} aria-label="Foto siguiente">→</button>
            </div>
          )}
          <button type="button" className={styles.switch} onClick={() => setShowMap(value => !value)}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              {showMap ? (
                <>
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="m4 18 5-4 3 2 5-5 4 4" />
                </>
              ) : (
                <path d="M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15" />
              )}
            </svg>
            {showMap ? "Ver fotos" : "Ver mapa"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Encuentranos() {
  return (
    <section id="encuentranos" aria-labelledby="visit-heading" className={`snap-section ${styles.section}`}>
      <div className={styles.layout}>
        <div className={styles.details} data-reveal="left">
          <p className={styles.eyebrow}>Encuéntranos</p>
          <h2 className={styles.heading} id="visit-heading">
            Nos vemos en<br />
            <span>la Narvarte
              <svg aria-hidden="true" viewBox="0 0 375 23">
                <path d="M4 19Q134 -2 370 10Q220 7 80 21" strokeWidth="5" />
              </svg>
            </span>
          </h2>

          <div className={styles.row}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.7" />
            </svg>
            <address>
              <strong>{street}</strong>
              {neighborhood}
            </address>
            <CopyAddress />
          </div>
          <div className={styles.row}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9.5" />
              <path d="M12 6.5V12l3.5 2" />
            </svg>
            <div>
              <div className={styles.hours}>
                <strong>12:00 a 20:00</strong>
                <StoreStatus />
              </div>
              Todos los días, incluso festivos
            </div>
          </div>
          <div className={styles.actions}>
            <a href={directions} target="_blank" rel="noopener noreferrer">
              Cómo llegar
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </a>
            <a href={whatsappLink("Hola, quiero información sobre Totto Gelato")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
          </div>
          <div className={styles.contacts}>
            <a href={`tel:+${whatsappNumber}`} aria-label="Llamar al 55 2890 6616">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 5a2 2 0 0 1 2-2h3a1 1 0 0 1 1 .75l.8 3.2a1 1 0 0 1-.4 1L7.6 9.3a14 14 0 0 0 7.1 7.1l1.35-1.8a1 1 0 0 1 1-.4l3.2.8a1 1 0 0 1 .75 1v3a2 2 0 0 1-2 2C10.16 21 3 13.84 3 5Z" />
              </svg>
              55 2890 6616
            </a>
            <a href="https://www.instagram.com/totto.gelato/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de @totto.gelato">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.55" />
              </svg>
              @totto.gelato
            </a>
          </div>
        </div>
        <StoreGallery />
      </div>
    </section>
  );
}
