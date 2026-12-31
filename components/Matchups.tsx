import { getRefs } from "@/lib/data/lookup";
import { getMatchups, smooth } from "@/lib/data/matchups";
import { fmt, pct } from "@/lib/format";

export default async function Matchups({ name }: { name: string }) {
  const data = await (async () => {
    const refs = await getRefs();
    const id = [...refs.hero].find(([, h]) => h.name === name)?.[0];
    return id ? { refs, rows: await getMatchups(id) } : null;
  })().catch(() => null);
  if (!data) return <p className="glass rounded-2xl p-5 text-sm">دادهٔ matchup در دسترس نیست.</p>;

  const rows = data.rows
    .filter((r) => r.games_played >= 10)
    .map((r) => ({ ...r, score: smooth(r.wins, r.games_played) }))
    .sort((a, b) => b.score - a.score);
  const half = Math.min(5, Math.floor(rows.length / 2));

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {([["Best matchups", rows.slice(0, half)], ["Worst matchups", rows.slice(rows.length - half).reverse()]] as const).map(([title, list]) => (
        <div key={title} className="glass rounded-2xl p-5">
          <h2 className="font-bold" dir="ltr">{title}</h2>
          <p className="mb-3 text-xs text-nexus-muted">مسابقات حرفه‌ای (OpenDota)، حداقل ۱۰ بازی؛ نمونه‌ها کوچک‌اند.</p>
          {list.map((r) => (
            <div key={r.hero_id} className="flex items-center justify-between border-t border-nexus-border/50 py-2 text-sm">
              <span className="flex items-center gap-3" dir="ltr">
                <img src={data.refs.hero.get(r.hero_id)?.img} alt="" width={56} height={32} className="rounded-md" />
                {data.refs.hero.get(r.hero_id)?.name}
              </span>
              <span>{pct((r.wins / r.games_played) * 100)} از {fmt(r.games_played)} بازی</span>
            </div>
          ))}
          {!list.length && <p className="text-sm">نمونهٔ کافی وجود ندارد.</p>}
        </div>
      ))}
    </section>
  );
}
