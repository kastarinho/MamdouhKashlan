import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { getCollection } from "@/lib/db";

const BASE = "https://kashlan.art";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getCollection();
  const staticPaths = ["", "/biography", "/timeline", "/collection", "/contact"];
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${p}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: p === "" ? 1 : 0.7
      });
    }
    for (const item of items) {
      entries.push({
        url: `${BASE}/${locale}/collection/${item.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.5
      });
    }
  }
  return entries;
}
