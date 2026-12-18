import type { Metadata } from "next";

/**
 * Canonical host. The bare domain (tottogelato.com) answers with a redirect to
 * www, so the canonical URL has to be the www one.
 */
export const siteUrl = "https://www.tottogelato.com";

/** Shop WhatsApp number, international format with no "+". */
export const whatsappNumber = "525528906616";

/** wa.me link that opens the chat with a message already typed. */
export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Message for the "order by WhatsApp" buttons. */
export const orderMessage = "Hola, quiero hacer un pedido en Totto Gelato.";

/**
 * Open Graph fields shared by every page. A page that sets `openGraph`
 * replaces the layout's whole object, so each one spreads this and adds its
 * own url, title and description.
 */
export const siteOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  locale: "es_MX",
  siteName: "Totto Gelato",
  images: [{ url: "/images/totto-social.jpg", width: 1200, height: 630, alt: "Totto Gelato" }],
};
