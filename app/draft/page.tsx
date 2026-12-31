import { Compass } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import { getRefs } from "@/lib/data/lookup";
import { getMatchups, getSynergy, smooth } from "@/lib/data/matchups";
import { fmt, pct } from "@/lib/format";

export const metadata = pageMeta("Dota 2 Draft Assistant", "پیشنهاد counter pick بر اساس آمار matchup.", "/draft", false);

type Params = { e?: string | string[]; a?: string | string[]; role?: string };
const ROLES = ["Carry", "Support", "Initiator", "Disabler", "Nuker", "Durable", "Pusher", "Escape"];

export default async function DraftPage({ searchParams }: { searchParams: Params }) {
  const refs = await getRefs().catch(() => null);
  if (!refs) return <p className="glass rounded-2xl p-5">OpenDota در دسترس نیست. کمی بعد دوباره امتحان کنید.</p>;

  const list = (v: Params["e"]) => [v ?? []].flat().slice(0, 5).map(Number);
  const known = (ids: number[]) => [...new Set(ids.filter((id) => refs.hero.has(id)))];
  const enemies = known(list(searchParams.e));
  const allies = known(list(searchParams.a));
  const options = [...refs.hero].sort((x, y) => x[1].name.localeCompare(y[1].name));

  const tables = await Promise.all(enemies.map(getMatchups)).catch(() => null);
  const synergy = allies.length ? await getSynergy(allies).then((r) => r.rows).catch(() => null) : null;
  const role = ROLES.includes(searchParams.role ?? "") ? searchParams.role! : "";
  const totals = new Map<number, { sum: number; games: number; n: number }>();
  tables?.forEach((rows) => rows.forEach((r) => {
    const t = totals.get(r.hero_id) ?? { sum: 0, games: 0, n: 0 };
    // ردیف از دید حریف است، پس برد پیشنهاد ما = باخت حریف
    totals.set(r.hero_id, { sum: t.sum + smooth(r.games_played - r.wins, r.games_played), games: t.games + r.games_played, n: t.n + 1 });
  }));
  const picks = [...totals]
    .filter(([id, t]) => t.n === enemies.length && t.games >= 10 * enemies.length && !enemies.includes(id) && !allies.includes(id))
    .filter(([id]) => !role || refs.hero.get(id)?.roles.includes(role))
    .map(([id, t]) => {
      const s = synergy?.find((r) => r.hero_id === id);
      const counter = t.sum / t.n;
      const together = s ? smooth(s.wins, s.games) : null;
      return { id, counter, together, games: t.games, score: together === null ? counter : counter * 0.65 + together * 0.35 };
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, 8);

  const selects = (key: "e" | "a", title: string, chosen: number[]) => (
    <fieldset className="glass space-y-2 rounded-2xl p-4">
      <legend className="px-2 font-bold" dir="ltr">{title}</legend>
      {[0, 1, 2, 3, 4].map((i) => (
        <select key={i} name={key} defaultValue={chosen[i] ?? ""} aria-label={`${title} ${i + 1}`} dir="ltr"
          className="w-full rounded-lg border border-nexus-border bg-nexus-surface px-3 py-2 text-sm">
          <option value="">—</option>
          {options.map(([id, h]) => <option key={id} value={id}>{h.name}</option>)}
        </select>
      ))}
    </fieldset>
  );

  return (
    <div className="space-y-6">
      <PageHeader icon={Compass} title="Draft Assistant" description="heroهای حریف و تیم خودتان را انتخاب کنید." />
      <form method="get" className="grid gap-4 sm:grid-cols-2">
        {selects("e", "Enemy team", enemies)}
        {selects("a", "Your team", allies)}
        <select name="role" defaultValue={role} aria-label="Role" dir="ltr" className="rounded-lg border border-nexus-border bg-nexus-surface px-3 py-2 text-sm sm:col-span-2">
          <option value="">All roles</option>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
        <button className="cta rounded-xl px-6 py-3 font-bold text-white sm:col-span-2">پیشنهاد hero</button>
      </form>
      {allies.length > 0 && !synergy && <p className="text-sm text-nexus-muted">دادهٔ synergy دریافت نشد؛ امتیاز فقط counter است.</p>}
      {enemies.length > 0 && !tables && <p className="glass rounded-2xl p-5">دریافت matchup ناموفق بود.</p>}
      {enemies.length > 0 && tables && (
        <section className="glass rounded-2xl p-5">
          <h2 className="font-bold">بهترین counter pickها</h2>
          <p className="mb-3 text-xs leading-6 text-nexus-muted">
            امتیاز = میانگین نرخ برد مقابل هر حریف در مسابقات حرفه‌ای، هموارشده به سمت ۵۰٪. اگر تیم خود را انتخاب کنید ۳۵٪ امتیاز از synergy می‌آید؛ role برچسب خود hero است و lane حساب نشده و امتیاز تضمین برد نیست.
          </p>
          {picks.map((p) => (
            <div key={p.id} className="flex items-center justify-between border-t border-nexus-border/50 py-2">
              <span className="flex items-center gap-3" dir="ltr">
                <img src={refs.hero.get(p.id)!.img} alt="" width={64} height={36} className="rounded-md" />
                {refs.hero.get(p.id)!.name}
              </span>
              <span className="text-sm">{pct(p.score)} <span className="text-nexus-muted" dir="ltr">Counter {pct(p.counter)} | Synergy {p.together === null ? "—" : pct(p.together)} | {fmt(p.games)}</span></span>
            </div>
          ))}
          {!picks.length && <p className="text-sm">برای این ترکیب نمونهٔ کافی وجود ندارد.</p>}
        </section>
      )}
    </div>
  );
}
