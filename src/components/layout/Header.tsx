"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "@/components/ui/TransitionLink";
import Magnetic from "@/components/ui/Magnetic";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { setScrollLocked } from "@/components/ui/SmoothScroll";

const navLinks = [
  { href: "/sabores", label: "Nuestros sabores" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/#encuentranos", label: "Encuéntranos" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Past the very top the full-width bar folds into a floating pill. The
  // header keeps the same outer height in both states, so the page below
  // never jumps when it morphs.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the full-screen mobile menu.
  useEffect(() => {
    setScrollLocked(isMenuOpen);
    return () => setScrollLocked(false);
  }, [isMenuOpen]);
  const close = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,padding] duration-500 ease-(--ease-out-soft) ${
        isScrolled ? "bg-transparent py-2" : "bg-[#690d0d] py-0"
      }`}
    >
      <div
        className={`relative mx-auto flex items-center justify-between transition-[max-width,padding,margin,border-radius,background-color,border-color,box-shadow] duration-500 ease-(--ease-out-soft) ${
          isScrolled
            ? "max-w-5xl rounded-full border border-white/10 bg-[#690d0d]/95 px-3 py-2 shadow-xl shadow-black/25 md:px-4 mx-3 sm:mx-4 lg:mx-auto"
            : "max-w-7xl border border-transparent px-6 py-4 md:px-8"
        }`}
      >
        <Link
          href="/"
          onClick={close}
          className="group flex items-center"
          aria-label="Totto Gelato Inicio"
        >
          <Image
            src="/images/LogoHeader.webp"
            alt="Totto Gelato"
            width={1800}
            height={1200}
            loading="eager"
            sizes="(min-width: 768px) 66px, 60px"
            className="h-10 w-auto transition-transform duration-500 ease-(--ease-out-soft) group-hover:-rotate-6 group-hover:scale-110 md:h-11"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Principal">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block overflow-hidden rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                      active ? "bg-white/10 text-white" : "text-totto-cream/85 hover:text-white"
                    }`}
                  >
                    {/* Text rolls up on hover: the copy below slides into place */}
                    <span className="relative block transition-transform duration-500 ease-(--ease-out-soft) group-hover:-translate-y-full">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 top-full block py-2 text-totto-honey transition-transform duration-500 ease-(--ease-out-soft) group-hover:-translate-y-full"
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Magnetic className="ml-2">
            <Link
              href="/#sabores"
              className="group inline-flex items-center gap-2 rounded-full bg-totto-cream px-5 py-2.5 text-sm font-bold text-totto-red-dark shadow-md transition-colors duration-300 hover:bg-white"
            >
              {/* Static on purpose: a pulsing dot in the sticky header cost a third of the frame rate. */}
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-totto-red" />
              Sabores del mes
            </Link>
          </Magnetic>
        </nav>

        <WhatsAppButton inlineOnMobile={pathname === "/sabores"} />

        {/* MOBILE MENU BUTTON: two bars that cross into an X */}
        <button
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
          className="relative z-60 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-totto-cream transition-colors hover:bg-white/20 lg:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
              isMenuOpen ? "rotate-45" : "-translate-y-1"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
              isMenuOpen ? "-rotate-45" : "translate-y-1"
            }`}
          />
        </button>
      </div>

      {/* MOBILE NAVIGATION: full-screen sheet with oversized links */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#690d0d] px-6 pb-10 pt-28 transition-[clip-path,visibility] duration-700 ease-(--ease-in-out-soft) lg:hidden ${
          isMenuOpen
            ? "visible [clip-path:circle(150%_at_calc(100%-2.75rem)_2.75rem)]"
            : "invisible [clip-path:circle(0%_at_calc(100%-2.75rem)_2.75rem)]"
        }`}
      >
        <nav aria-label="Menú móvil">
          <ul className="space-y-2">
            {navLinks.map((link, i) => (
              <li key={link.href} className="overflow-hidden">
                <Link
                  href={link.href}
                  onClick={close}
                  tabIndex={isMenuOpen ? undefined : -1}
                  style={{ transitionDelay: isMenuOpen ? `${180 + i * 70}ms` : "0ms" }}
                  className={`block font-condensed text-5xl font-bold uppercase leading-[1.1] tracking-tight text-totto-cream transition-transform duration-700 ease-(--ease-out-soft) active:text-totto-honey ${
                    isMenuOpen ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`space-y-5 transition-opacity duration-500 ${isMenuOpen ? "opacity-100 delay-500" : "opacity-0"}`}
        >
          <Link
            href="/#sabores"
            onClick={close}
            tabIndex={isMenuOpen ? undefined : -1}
            className="block w-full rounded-full bg-totto-cream px-5 py-4 text-center text-base font-bold text-totto-red-dark"
          >
            Sabores del mes
          </Link>
          <p className="text-sm text-totto-cream/70">
            San Borja 1405, Vértiz Narvarte · Lun a Dom 12:00 a 20:00
          </p>
        </div>
      </div>
    </header>
  );
}
