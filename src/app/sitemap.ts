import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/sabores`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/nosotros`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/aviso-de-privacidad`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
