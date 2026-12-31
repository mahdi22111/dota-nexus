import Link from "next/link";
import { Users } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import Performance from "@/components/Performance";
import LookupForm from "@/components/LookupForm";
import { getPlayer, getRefs } from "@/lib/data/lookup";
import { fmt, pct } from "@/lib/format";

export const metadata = pageMeta("تحلیل بازیکن Dota 2", "آمار بازیکن Dota 2 با شناسهٔ حساب.", "/players", false);

export default async function PlayersPage({ searchParams }: { searchParams: { id?: string } }) {
  const raw = String(searchParams.id ?? "").trim();
  const valid = /^\d{1,17}$/.test(raw);
  const offset = BigInt("76561197960265728");
  const id = valid && BigInt(raw) > offset ? String(BigInt(raw) - offset) : raw; // Steam64 به Steam32
  const data = valid ? await Promise.all([getPlayer(id), getRefs()]).catch((e: Error) => e) : null;

  let body = raw && !valid ? <p>شناسه باید فقط عدد باشد.</p> : null;
  if (data instanceof Error) body = <p className="glass rounded-2xl p-5">دریافت بازیکن ناموفق بود ({data.message}).</p>;
  else if (data) {
    const [p, refs] = data;
    const games = p.wl.win + p.wl.lose;
    const name = (hero: number) => refs.hero.get(hero)?.name ?? String(hero);
    body = !p.profile || !games ? (
      <p className="glass rounded-2xl p-5">دادهٔ عمومی برای این حساب در دسترس نیست. ممکن است پروفایل خصوصی باشد.</p>
    ) : (
      <div className="space-y-6">
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          {p.profile.avatarfull && <img src={p.profile.avatarfull} alt="" width={72} height={72} className="rounded-xl" />}
          <div>
            <h2 className="text-2xl font-black">{p.profile.personaname}</h2>
            <p className="text-sm text-nexus-muted">{fmt(games)} بازی، نرخ برد {pct((p.wl.win / games) * 100)}. منبع: OpenDota</p>
          </div>
        </div>
        <Performance id={id} />
        <div className="glass rounded-2xl p-5">
          <h3 className="mb-3 font-bold">قهرمان‌های پرتکرار</h3>
          {p.heroes.filter((h) => h.games > 0).slice(0, 10).map((h) => (
            <div key={h.hero_id} className="flex justify-between border-t border-nexus-border/50 py-2 text-sm">
              <span dir="ltr">{name(h.hero_id)}</span>
              <span>{fmt(h.games)} بازی، برد {pct((h.win / h.games) * 100)}{h.games < 20 && "، نمونه کم"}</span>
            </div>
          ))}
        </div>
        <div className="glass rounded-2xl p-5">
          <h3 className="mb-3 font-bold">مسابقات اخیر</h3>
          {p.recent.map((m) => (
            <Link key={m.match_id} href={`/matches?id=${m.match_id}`} className="flex flex-wrap justify-between gap-2 border-t border-nexus-border/50 py-2 text-sm">
              <span dir="ltr">{name(m.hero_id)}</span>
              <span>{m.radiant_win == null ? "نتیجه نامشخص" : (m.player_slot < 128) === m.radiant_win ? "برد" : "باخت"}</span>
              <span dir="ltr">{m.kills}/{m.deaths}/{m.assists}</span>
              <span dir="ltr">{m.gold_per_min} GPM / {m.xp_per_min} XPM</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader icon={Users} title="تحلیل بازیکن" description="Steam32 یا Steam64 ID را وارد کنید."><LookupForm label="Account ID" value={raw} /></PageHeader>
      {body}
    </div>
  );
}
