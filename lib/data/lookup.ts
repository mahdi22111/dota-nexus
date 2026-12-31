import { z } from "zod";
import { odFetch } from "@/lib/opendota/client";

const n = z.number().nullish().transform((v) => v ?? 0);
const CDN = "https://cdn.cloudflare.steamstatic.com";

export async function getRefs() {
  const [heroes, items] = await Promise.all([
    odFetch("/heroStats", z.array(z.object({ id: z.number(), localized_name: z.string(), img: z.string(), roles: z.array(z.string()).default([]) }).transform((h) => ({ ...h, roles: h.roles ?? [] }))), 86400),
    odFetch("/constants/item_ids", z.record(z.string()), 86400).catch(() => ({}) as Record<string, string>),
  ]);
  return {
    hero: new Map(heroes.map((h) => [h.id, { name: h.localized_name, img: CDN + h.img.replace(/\?$/, ""), roles: h.roles }])),
    item: (id: number) => (items[String(id)] ? `${CDN}/apps/dota2/images/dota_react/items/${items[String(id)]}.png` : null),
  };
}

const matchPlayer = z.object({
  isRadiant: z.boolean(), hero_id: n, personaname: z.string().nullish(), account_id: z.number().nullish(),
  kills: n, deaths: n, assists: n, gold_per_min: n, xp_per_min: n, last_hits: n, denies: n,
  net_worth: n, hero_damage: n, tower_damage: n, hero_healing: n,
  benchmarks: z.record(z.object({ pct: z.number().nullish() })).nullish().catch(null),
  item_0: n, item_1: n, item_2: n, item_3: n, item_4: n, item_5: n,
});
export type MatchPlayer = z.infer<typeof matchPlayer>;

export const getMatch = (id: string) =>
  odFetch(`/matches/${id}`, z.object({
    radiant_win: z.boolean(), duration: z.number(), radiant_score: n, dire_score: n, start_time: n,
    radiant_gold_adv: z.array(z.number()).nullish(), radiant_xp_adv: z.array(z.number()).nullish(),
    players: z.array(matchPlayer),
  }));

export async function getPlayer(id: string) {
  const [info, wl, recent, heroes] = await Promise.all([
    odFetch(`/players/${id}`, z.object({ profile: z.object({ personaname: z.string().nullish(), avatarfull: z.string().nullish() }).nullish() }), 300),
    odFetch(`/players/${id}/wl`, z.object({ win: n, lose: n }), 300),
    odFetch(`/players/${id}/recentMatches`, z.array(z.object({
      match_id: z.number(), hero_id: n, player_slot: n, radiant_win: z.boolean().nullish(),
      kills: n, deaths: n, assists: n, gold_per_min: n, xp_per_min: n,
    })), 300),
    odFetch(`/players/${id}/heroes`, z.array(z.object({ hero_id: z.coerce.number(), games: n, win: n })), 3600),
  ]);
  return { profile: info.profile, wl, recent, heroes };
}
