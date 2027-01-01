import { pageMeta } from "@/lib/seo";
import {
  Activity,
  Ban,
  BarChart3,
  Crown,
  Flame,
  GitBranch,
  Swords,
  Trophy,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { wilson } from "@/lib/stats";
import PendulumWave from "@/components/PendulumWave";
import StatCard from "@/components/StatCard";
import TopTable from "@/components/TopTable";
import HeroPickChart from "@/components/HeroPickChart";
import ActivityChart from "@/components/ActivityChart";
import DemoBanner from "@/components/DemoBanner";
import GlassIcon from "@/components/GlassIcon";
import HeroCanvas from "@/components/HeroCanvas";
import { getSnapshot } from "@/lib/data";
import { DEMO_ACTIVITY, DEMO_TRENDS, MIN_RELIABLE_MATCHES } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";

export const revalidate = 3600;

export default async function DashboardPage() {
  const snap = await getSnapshot();
  const { heroes, meta } = snap;
  const live = snap.mode === "live";

  const byPick = [...heroes].sort((a, b) => b.pick - a.pick);
  const byBan = [...heroes].sort((a, b) => b.ban - a.ban);
  const byWin = heroes.filter((h) => h.matches >= MIN_RELIABLE_MATCHES).sort((a, b) => wilson(b.win, b.matches).low - wilson(a.win, a.matches).low);
  const topPick = byPick[0];
  const topWin = byWin[0] ?? byPick[0];
  const topBan = byBan[0];
  const topPro = [...heroes]
    .filter((h) => (h.proPick ?? 0) > 0)
    .sort((a, b) => (b.proPick ?? 0) - (a.proPick ?? 0))[0];

  const activity = DEMO_ACTIVITY.map((matches, i) => ({ day: fmt(i + 1), matches }));

  return (
    <div className="space-y-10">
      <section className="electric glass relative overflow-hidden flex min-h-[30rem] items-center rounded-3xl p-7 md:p-12">
        <HeroCanvas />
        <div className="hero-copy relative max-w-2xl space-y-5">
          <div className="flex items-center gap-4">
            <GlassIcon icon={Zap} tone="gold" size="lg" />
            <div>
              <h1 className="text-gradient neon text-5xl font-black tracking-tight">داشبورد</h1>
              <p className="mt-2 text-sm text-nexus-muted">
                بازه زمانی: {meta.timeRange}، حجم نمونه: {fmt(meta.totalMatches)} مسابقه
              </p>
            </div>
          </div>
          <DemoBanner mode={snap.mode} fetchedAt={snap.fetchedAt} error={snap.error} />
          <div className="flex flex-wrap gap-3">
            <Link href="/meta" className="cta rounded-xl px-5 py-2.5 font-bold text-white">دیدن متای بازی</Link>
            <Link href="/compare" className="glass rounded-xl px-5 py-2.5 font-bold">مقایسه قهرمان‌ها</Link>
          </div>
        </div>
      </section>

      <PendulumWave />

      <section className="space-y-4">
        <h2 className="text-lg font-bold">آمار کلی</h2>
        <div className="bento">
          <StatCard label="کل مسابقات" value={fmt(meta.totalMatches)} icon={Swords} tone="red" />
          <StatCard
            label="کل بازیکنان"
            value={meta.totalPlayers === null ? "—" : fmt(meta.totalPlayers)}
            hint={meta.totalPlayers === null ? "از این منبع در دسترس نیست" : undefined}
            icon={Users}
            tone="violet"
          />
          <StatCard label="پچ فعلی" value={meta.patch} hint="آخرین پچ ثبت‌شده؛ آمار به تفکیک پچ نیست" icon={GitBranch} tone="cyan" />
          <StatCard
            label="پرطرفدارترین قهرمان"
            value={topPick.name}
            hint={`نرخ انتخاب ${pct(topPick.pick)}، ${fmt(topPick.matches)} بازی`}
            icon={Flame}
            tone="red"
          />
          <StatCard
            label="بیشترین نرخ برد"
            value={topWin.name}
            hint={`نرخ برد ${pct(topWin.win)}، ${fmt(topWin.matches)} بازی`}
            icon={Crown}
            tone="gold"
          />
          <StatCard
            label="بیشترین بن"
            value={topBan.name}
            hint={`نرخ بن ${pct(topBan.ban)}، ${fmt(topBan.matches)} بازی`}
            icon={Ban}
            tone="violet"
          />
          <StatCard
            label="پرطرفدارترین در حرفه‌ای‌ها"
            value={topPro ? topPro.name : "—"}
            hint={topPro ? `${fmt(topPro.proPick ?? 0)} انتخاب حرفه‌ای` : "داده حرفه‌ای در دسترس نیست"}
            icon={Trophy}
            tone="gold"
          />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold">نمای کلی متا</h2>
          <p className="mt-1 text-sm text-nexus-muted">
            نرخ برد فقط برای قهرمان‌هایی نشان داده می‌شود که حداقل {fmt(MIN_RELIABLE_MATCHES)} بازی دارند.
          </p>
        </div>
        <div className="grid grid-cols-12 gap-4 [&>*]:col-span-12 lg:[&>*]:col-span-4">
          <TopTable title="پرانتخاب‌ترین‌ها" icon={Flame} tone="red" rows={byPick} metric="pick"
            note={`حجم نمونه: ${fmt(meta.totalMatches)} مسابقه، ${meta.timeRange}`} />
          <TopTable title="بیشترین نرخ برد" icon={Crown} tone="gold" rows={byWin} metric="win"
            note={`فقط قهرمان‌های با حداقل ${fmt(MIN_RELIABLE_MATCHES)} بازی، ${meta.timeRange}`} />
          <TopTable title="بیشترین بن" icon={Ban} tone="violet" rows={byBan} metric="ban"
            note={live ? "نرخ بن از مسابقات حرفه‌ای محاسبه شده است" : `حجم نمونه: ${fmt(meta.totalMatches)} مسابقه`} />
        </div>
      </section>

      {live ? (
        <section className="glass rounded-2xl p-6 text-sm leading-7 text-nexus-muted">
          نمودار فعالیت روزانه و تغییر محبوبیت نیازمند ذخیرهٔ تاریخچه‌ی روزانه است. OpenDota در یک درخواست
          فقط وضعیت فعلی را می‌دهد، پس این بخش‌ها بعد از راه‌اندازی ذخیرهٔ تاریخچه فعال می‌شوند و تا آن زمان
          داده‌ای ساخته نمی‌شود.
        </section>
      ) : (
        <section className="grid grid-cols-12 gap-4 [&>*]:col-span-12 lg:[&>*]:col-span-4">
          <div className="electric glass space-y-5 rounded-2xl p-5 md:p-6 lg:!col-span-8">
            <div className="flex items-center gap-3">
              <GlassIcon icon={Activity} tone="red" size="sm" />
              <div>
                <h2 className="text-lg font-bold">فعالیت مسابقات در ۱۴ روز اخیر</h2>
                <p className="text-sm text-nexus-muted">تعداد مسابقات تحلیل‌شده در هر روز (نمایشی)</p>
              </div>
            </div>
            <ActivityChart data={activity} />
          </div>
          <div className="electric glass rounded-2xl p-5 md:p-6 lg:!col-span-4">
            <div className="mb-5 flex items-center gap-3">
              <GlassIcon icon={TrendingUp} tone="cyan" size="sm" />
              <div>
                <h2 className="text-lg font-bold">تغییر محبوبیت</h2>
                <p className="text-sm text-nexus-muted">نسبت به دورهٔ قبل (نمایشی)</p>
              </div>
            </div>
            <ul className="space-y-1">
              {DEMO_TRENDS.map((t) => {
                const up = t.change > 0;
                const Icon = up ? TrendingUp : TrendingDown;
                return (
                  <li key={t.name} className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]">
                    <span className="flex items-center gap-2 text-sm" dir="ltr">
                      <Icon size={14} className={up ? "text-nexus-text" : "text-nexus-red"} />
                      {t.name}
                    </span>
                    <span className={`font-bold tabular-nums ${up ? "text-nexus-text" : "text-nexus-red"}`}>
                      {up ? "+" : ""}
                      {t.change.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="electric glass space-y-5 rounded-2xl p-5 md:p-7">
        <div className="flex items-center gap-3">
          <GlassIcon icon={BarChart3} tone="violet" size="sm" />
          <div>
            <h2 className="text-lg font-bold">توزیع نرخ انتخاب</h2>
            <p className="text-sm text-nexus-muted">سه قهرمان اول با رنگ قرمز مشخص شده‌اند.</p>
          </div>
        </div>
        <HeroPickChart data={heroes} />
      </section>
    </div>
  );
}

export async function generateMetadata() {
  const snap = await getSnapshot();
  return pageMeta(
    "داشبورد آمار Dota 2",
    "داشبورد زندهٔ Dota 2 با پرانتخاب‌ترین، پربرد‌ترین و پربن‌ترین قهرمان‌ها به زبان فارسی.",
    "/",
    snap.mode === "live",
  );
}
