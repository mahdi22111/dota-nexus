import { RULES, getItems, getPopularity, itemImg } from "@/lib/data/advice";
import type { MatchPlayer } from "@/lib/data/lookup";
import { fmt } from "@/lib/format";

export default async function ItemAdvice({ player, enemies }: { player: MatchPlayer; enemies: string[] }) {
  const [items, pop] = await Promise.all([getItems().catch(() => null), getPopularity(player.hero_id).catch(() => null)]);
  if (!items) return <p className="text-nexus-muted">دادهٔ آیتم‌ها در دسترس نیست.</p>;

  const byId = new Map(Object.entries(items).map(([key, v]) => [v.id, { key, ...v }]));
  const owned = new Set([0, 1, 2, 3, 4, 5].map((i) => byId.get(player[`item_${i}` as "item_0"])?.key));
  const picks: { key: string; why: string }[] = [];

  for (const rule of RULES) {
    const found = enemies.filter((e) => rule.heroes.includes(e));
    if (!found.length) continue;
    for (const key of rule.items) if (!owned.has(key)) picks.push({ key, why: `ترکیب حریف: ${found.join(", ")} ${rule.why}.` });
  }

  const merged: Record<string, number> = {};
  for (const phase of [pop?.mid_game_items, pop?.late_game_items])
    for (const [id, c] of Object.entries(phase ?? {})) merged[id] = (merged[id] ?? 0) + c;
  Object.entries(merged)
    .map(([id, c]) => ({ item: byId.get(Number(id)), c }))
    .filter(({ item }) => item?.created && (item.cost ?? 0) >= 2000 && !owned.has(item.key) && !picks.some((p) => p.key === item.key))
    .sort((a, b) => b.c - a.c)
    .slice(0, 3)
    .forEach(({ item, c }) => picks.push({ key: item!.key, why: `محبوب روی این hero: ${fmt(c)} خرید در mid/late مسابقات حرفه‌ای.` }));

  return (
    <div className="space-y-2">
      <h4 className="font-bold">آیتم‌هایی که می‌توانستید بخرید و دلیلش</h4>
      {picks.map((p) => (
        <div key={p.key} className="flex items-center gap-3 rounded-lg bg-white/[0.04] p-2">
          <img src={itemImg(p.key)} alt="" width={48} height={35} loading="lazy" className="rounded" />
          <p><b dir="ltr" className="block">{items[p.key]?.dname ?? p.key}</b>{p.why}</p>
        </div>
      ))}
      {!picks.length && <p className="text-nexus-muted">پیشنهادی وجود ندارد.</p>}
      <p className="text-xs text-nexus-muted">پیشنهادها position و وضعیت لحظه‌ای بازی را در نظر نمی‌گیرند.</p>
    </div>
  );
}
