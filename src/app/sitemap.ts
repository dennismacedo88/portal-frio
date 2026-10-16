import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

// Página única. Sem lastModified (não temos data real de atualização).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
