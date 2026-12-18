import type { Metadata } from "next";
import { siteOpenGraph } from "@/lib/site";
import AboutHero from "@/components/sections/about/AboutHero";
import Historia from "@/components/sections/about/Historia";
import MetodoArtesanal from "@/components/sections/about/MetodoArtesanal";
import MisionVisionValores from "@/components/sections/about/MisionVisionValores";
import AboutCTA from "@/components/sections/about/AboutCTA";
import TottoJourney from "@/components/ui/TottoJourney";
import styles from "@/components/ui/TottoJourney.module.css";

const title = "Nosotros | Totto Gelato";
const description = "Conoce nuestra historia de Florencia a la Narvarte, nuestra filosofía y nuestro método artesanal de elaboración de gelato.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nosotros" },
  openGraph: { ...siteOpenGraph, url: "/nosotros", title, description },
};

export default function NosotrosPage() {
  return (
    <main className={`min-h-screen bg-[#fbf7e6] text-totto-dark relative overflow-x-clip ${styles.route}`}>
      <TottoJourney />
      {/* overflow-x-clip, not overflow-hidden: "hidden" would turn <main> into a
          scroll container, which detaches the sections from the page scroller and
          breaks scroll snapping. "clip" crops without creating a scrollport. */}
      <AboutHero />
      <Historia />
      <MetodoArtesanal />

      {/* Container with BackgorundAboutUS.webp background */}
      <div className="relative z-10 pb-24">
        {/* Background image container */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-40 select-none"
          style={{
            backgroundImage: "url('/images/BackgorundAboutUS.webp')",
            backgroundSize: "100% auto",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat"
          }}
        />

        <div className="relative z-10">
          <MisionVisionValores />
          <AboutCTA />
        </div>
      </div>
    </main>
  );
}
