import type { HeroStat } from "@/lib/demo-data";

/** آدرس عکس رسمی قهرمان. برای داده‌ی نمایشی از روی نام ساخته می‌شود. */
export function heroImg(h: HeroStat) {
  if (h.img) return h.img;
  const key = h.name === "Shadow Fiend" ? "nevermore" : h.name === "Anti-Mage" ? "antimage" : h.name.toLowerCase().replace(/ /g, "_");
  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${key}.png`;
}
