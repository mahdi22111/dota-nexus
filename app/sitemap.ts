import type { MetadataRoute } from "next";
import { getSnapshot } from "@/lib/data";
import { heroSlug } from "@/lib/demo-data";
import { SITE_URL } from "@/lib/site";

/**
 * فقط وقتی داده‌ی زنده در دسترس است صفحات را در نقشه قرار می‌دهیم.
 * داده‌ی نمایشی نباید ایندکس شود.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const snap = await getSnapshot();
  if (snap.mode !== "live") return [];

  const lastModified = new Date(snap.fetchedAt);
  const corePaths = ["", "/meta", "/heroes", "/compare"];

  const core = corePaths.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified,
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const heroes = snap.heroes.map((h) => ({
    url: `${SITE_URL}/heroes/${heroSlug(h.name)}`,
    lastModified,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  return [...core, ...heroes];
}
