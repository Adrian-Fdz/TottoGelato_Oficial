import type { Metadata } from "next";
import { siteOpenGraph } from "@/lib/site";
import AboutHero from "@/components/sections/about/AboutHero";
import TottoAlbum from "@/components/sections/about/TottoAlbum";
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
      <AboutHero />
      <TottoAlbum />
      <Historia />
      <MetodoArtesanal />
      <MisionVisionValores />
      <AboutCTA />
    </main>
  );
}
