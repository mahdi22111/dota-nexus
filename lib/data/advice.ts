import { z } from "zod";
import { odFetch } from "@/lib/opendota/client";

export const getItems = () =>
  odFetch("/constants/items", z.record(z.object({ id: z.number(), dname: z.string().nullish(), cost: z.number().nullish(), created: z.boolean().nullish() })), 86400);

const counts = z.record(z.coerce.number()).nullish();
export const getPopularity = (heroId: number) =>
  odFetch(`/heroes/${heroId}/itemPopularity`, z.object({ mid_game_items: counts, late_game_items: counts }), 86400);

export const itemImg = (key: string) => `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${key}.png`;

/** قاعده‌های دستی بر اساس ترکیب حریف. آمار نیستند. */
export const RULES: { heroes: string[]; items: string[]; why: string }[] = [
  { heroes: ["Phantom Assassin", "Windranger", "Brewmaster"], items: ["monkey_king_bar"], why: "evasion دارد و ضربه‌های شما خطا می‌رود" },
  { heroes: ["Riki", "Bounty Hunter", "Clinkz", "Nyx Assassin", "Weaver"], items: ["dust", "ward_sentry"], why: "نامرئی می‌شود و باید دیده شود" },
  { heroes: ["Dazzle", "Necrophos", "Huskar", "Alchemist", "Io", "Oracle", "Witch Doctor"], items: ["spirit_vessel", "shivas_guard"], why: "heal زیادی دارد و باید کم شود" },
  { heroes: ["Zeus", "Lina", "Lion", "Leshrac", "Skywrath Mage", "Invoker"], items: ["black_king_bar", "pipe"], why: "magic damage و disable زیادی دارد" },
  { heroes: ["Doom", "Beastmaster", "Bane"], items: ["sphere"], why: "disable تک‌هدف مهمی دارد که Linken’s می‌تواند آن را بگیرد" },
  { heroes: ["Phantom Lancer", "Naga Siren", "Chaos Knight", "Terrorblade"], items: ["mjollnir", "bfury"], why: "illusion زیاد می‌سازد و به damage گروهی نیاز است" },
];
