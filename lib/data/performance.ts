import { z } from "zod";
import { odFetch } from "@/lib/opendota/client";

const n = z.number().nullish().transform((v) => v ?? 0);

export const getHistory = (id: string) =>
  odFetch(`/players/${id}/matches?limit=200&${["hero_id", "start_time", "duration", "player_slot", "radiant_win", "kills", "deaths", "assists", "gold_per_min", "xp_per_min", "last_hits", "hero_damage"].map((f) => `project=${f}`).join("&")}`,
    z.array(z.object({ hero_id: n, start_time: n, duration: n, player_slot: n, radiant_win: z.boolean().nullish(), kills: n, deaths: n, assists: n, gold_per_min: n, xp_per_min: n, last_hits: n, hero_damage: n })), 600);
export type Game = Awaited<ReturnType<typeof getHistory>>[number];

const curve = z.array(z.object({ percentile: z.number(), value: z.number().nullish() })).optional();
const getBench = (hero: number) =>
  odFetch(`/benchmarks?hero_id=${hero}`, z.object({ result: z.object({ gold_per_min: curve, xp_per_min: curve, kills_per_min: curve, last_hits_per_min: curve, hero_damage_per_min: curve }) }), 86400);

export const SKILLS = ["Farm", "Experience", "Kills", "Last hits", "Damage", "Survival"] as const;
// وزن‌ها به ترتیب SKILLS؛ برای support فارم اهمیت کمتری دارد
const WEIGHTS = { Core: [3, 2, 1, 2, 2, 2], Support: [1, 2, 1, 0, 2, 3] };

export async function skillRating(games: Game[]) {
  const recent = games.filter((g) => g.duration > 600).slice(0, 20);
  const heroes = [...new Set(recent.map((g) => g.hero_id))];
  const bench = new Map(await Promise.all(heroes.map(async (h) => [h, await getBench(h).catch(() => null)] as const)));
  const sum = SKILLS.map(() => 0);
  let count = 0, total = 0, cores = 0;
  for (const g of recent) {
    const b = bench.get(g.hero_id)?.result;
    if (!b) continue;
    const min = g.duration / 60;
    const rank = (c: z.infer<typeof curve>, v: number) => (c ?? []).reduce((r, p) => (v >= (p.value ?? Infinity) ? p.percentile * 100 : r), 0);
    const role = g.last_hits / min >= 3.5 ? "Core" : "Support";
    const s = [rank(b.gold_per_min, g.gold_per_min), rank(b.xp_per_min, g.xp_per_min), rank(b.kills_per_min, g.kills / min),
      rank(b.last_hits_per_min, g.last_hits / min), rank(b.hero_damage_per_min, g.hero_damage / min),
      Math.max(0, 100 - (g.deaths / min) * 300)];
    const w = WEIGHTS[role];
    total += s.reduce((a, v, i) => a + v * w[i], 0) / w.reduce((a, v) => a + v, 0);
    s.forEach((v, i) => (sum[i] += v));
    count++;
    if (role === "Core") cores++;
  }
  return count ? { score: Math.round(total / count), count, cores, skills: sum.map((v) => Math.round(v / count)) } : null;
}
