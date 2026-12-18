import type { Metadata } from "next";
import { siteOpenGraph } from "@/lib/site";
import SaboresCatalog from "@/components/sections/sabores/SaboresCatalog";

const title = "Sabores | Totto Gelato";
const description =
  "Explora el catálogo de sabores de Totto Gelato: gelatos artesanales, sabores de temporada y creaciones especiales en CDMX.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sabores" },
  openGraph: { ...siteOpenGraph, url: "/sabores", title, description },
};

export default function SaboresPage() {
  return <SaboresCatalog />;
}
