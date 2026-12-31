import Link from "next/link";
import { Tv } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import LookupForm from "@/components/LookupForm";
import Improve from "@/components/Improve";
import AdvChart from "@/components/AdvChart";
import { getMatch, getRefs } from "@/lib/data/lookup";
import { fmt, fmtDate } from "@/lib/format";

export const metadata = pageMeta("تحلیل مسابقه Dota 2", "تحلیل مسابقهٔ Dota 2 با شناسهٔ مسابقه.", "/matches", false);

export default async function MatchesPage({ searchParams }: { searchParams: { id?: string } }) {
  const id = String(searchParams.id ?? "").trim();
  const valid = /^\d{1,12}$/.test(id);
  const data = valid ? await Promise.all([getMatch(id), getRefs()]).catch((e: Error) => e) : null;

  let body = id && !valid ? <p>شناسه باید فقط عدد باشد.</p> : null;
  if (data instanceof Error) body = <p className="glass rounded-2xl p-5">دریافت مسابقه ناموفق بود ({data.message}).</p>;
  else if (data) {
    const [m, refs] = data;
    const gold = m.radiant_gold_adv;
    body = (
      <div className="space-y-6">
        <div className="glass rounded-2xl p-5">
          <p className="text-2xl font-black">{m.radiant_win ? "Radiant" : "Dire"} برنده شد</p>
          <p className="text-sm text-nexus-muted">
            {fmtDate(new Date(m.start_time * 1000).toISOString())}، مدت {fmt(Math.floor(m.duration / 60))} دقیقه، امتیاز{" "}
            <span dir="ltr">{m.radiant_score} - {m.dire_score}</span>. منبع: OpenDota
          </p>
          {gold?.length ? (
            <p className="mt-2 text-sm">بیشترین برتری طلای Radiant: {fmt(Math.max(0, ...gold))}، و Dire: {fmt(Math.max(0, ...gold.map((g) => -g)))}.</p>
          ) : <p className="mt-2 text-sm text-nexus-muted">این مسابقه در OpenDota تجزیه (parse) نشده و نمودار زمانی ندارد.</p>}
        </div>
        <div className="grid grid-cols-5 gap-2 md:grid-cols-10" dir="ltr">
          {m.players.map((p, i) => (
            <img key={i} src={refs.hero.get(p.hero_id)?.img} alt={refs.hero.get(p.hero_id)?.name ?? ""}
              className={`tilt w-full rounded-lg border-b-4 ${p.isRadiant ? "border-emerald-500" : "border-nexus-red"}`} />
          ))}
        </div>
        {gold?.length ? <div className="glass rounded-2xl p-5"><AdvChart gold={gold} xp={m.radiant_xp_adv ?? []} /></div> : null}
        {[true, false].map((side) => (
          <div key={String(side)} className="glass overflow-x-auto rounded-2xl p-3">
            <h2 className="p-2 font-bold">{side ? "Radiant" : "Dire"}</h2>
            <table className="w-full min-w-[900px] text-sm" dir="ltr">
              <thead className="text-xs text-nexus-muted">
                <tr>{["Hero / Player", "K/D/A", "Net worth", "GPM/XPM", "LH/DN", "Hero dmg", "Tower dmg", "Healing", "Items"].map((h) => <th key={h} className="p-2 text-left">{h}</th>)}</tr>
              </thead>
              <tbody>
                {m.players.filter((p) => p.isRadiant === side).map((p, i) => (
                  <tr key={i} className="border-t border-nexus-border/50">
                    <td className="p-2">
                      <img src={refs.hero.get(p.hero_id)?.img} alt="" width={64} height={36} className="mb-1 rounded-md" />
                      <b>{refs.hero.get(p.hero_id)?.name ?? p.hero_id}</b>
                      <span className="block text-xs text-nexus-muted">
                        {p.account_id ? <Link href={`/players?id=${p.account_id}`}>{p.personaname ?? p.account_id}</Link> : "Anonymous"}
                      </span>
                    </td>
                    <td className="p-2">{p.kills}/{p.deaths}/{p.assists}</td>
                    <td className="p-2">{p.net_worth}</td>
                    <td className="p-2">{p.gold_per_min}/{p.xp_per_min}</td>
                    <td className="p-2">{p.last_hits}/{p.denies}</td>
                    <td className="p-2">{p.hero_damage}</td>
                    <td className="p-2">{p.tower_damage}</td>
                    <td className="p-2">{p.hero_healing}</td>
                    <td className="p-2"><span className="flex gap-1">
                      {[p.item_0, p.item_1, p.item_2, p.item_3, p.item_4, p.item_5].map((it, j) => {
                        const src = refs.item(it);
                        return src ? <img key={j} src={src} alt="" width={32} height={24} loading="lazy" /> : null;
                      })}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">Match Improvement</h2>
          <p className="text-sm text-nexus-muted">
            درصدها رتبهٔ بازیکن نسبت به بازی‌های دیگر با همان hero است (benchmark از OpenDota). پیشنهادها راهنمای کلی‌اند، نه تحلیل replay. روی hero خودتان بزنید.
          </p>
          {m.players.map((p, i) => <Improve key={i} player={p} hero={refs.hero.get(p.hero_id)?.name ?? String(p.hero_id)} duration={m.duration} img={refs.hero.get(p.hero_id)?.img}
            enemies={m.players.filter((o) => o.isRadiant !== p.isRadiant).map((o) => refs.hero.get(o.hero_id)?.name ?? "")} />)}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader icon={Tv} title="تحلیل مسابقه" description="شناسهٔ مسابقه (Match ID) را وارد کنید."><LookupForm label="Match ID" value={id} /></PageHeader>
      {body}
    </div>
  );
}
