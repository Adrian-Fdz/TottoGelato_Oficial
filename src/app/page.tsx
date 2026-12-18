import Hero from "@/components/sections/Hero";
import AnnouncementTicker from "@/components/sections/AnnouncementTicker";
import SaboresPreview from "@/components/sections/SaboresPreview";
import Proceso from "@/components/sections/Proceso";
import NosotrosPreview from "@/components/sections/NosotrosPreview";
import Testimonios from "@/components/sections/Testimonios";
import Galeria from "@/components/sections/Galeria";
import SocialInvite from "@/components/sections/SocialInvite";
import Encuentranos from "@/components/sections/Encuentranos";
import TottoJourney from "@/components/ui/TottoJourney";
import styles from "@/components/ui/TottoJourney.module.css";

export default function Home() {
  return (
    <main className={`relative flex-1 bg-totto-white ${styles.route}`}>
      <TottoJourney />
      <Hero />
      <AnnouncementTicker />
      <SaboresPreview />
      <Proceso />
      <NosotrosPreview />
      <Testimonios />
      <Galeria />
      <SocialInvite />
      <Encuentranos />
    </main>
  );
}

