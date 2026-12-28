import {
  Ban,
  Crown,
  Flame,
  GitBranch,
  Swords,
  Trophy,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  Activity,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import TopTable from "@/components/TopTable";
import HeroPickChart from "@/components/HeroPickChart";
import ActivityChart from "@/components/ActivityChart";
import DemoBanner from "@/components/DemoBanner";
import GlassIcon from "@/components/GlassIcon";
import LightningArc from "@/components/LightningArc";
import {
  DEMO_ACTIVITY,
  DEMO_HEROES,
  DEMO_META,
  DEMO_TRENDS,
  MIN_RELIABLE_MATCHES,
} from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";

export default function DashboardPage() {
  const heroes = DEMO_HEROES;

  const byPick = [...heroes].sort((a, b) => b.pick - a.pick);
  const byBan = [...heroes].sort((a, b) => b.ban - a.ban);
  const byWin = heroes
    .filter((h) => h.matches >= MIN_RELIABLE_MATCHES)
    .sort((a, b) => b.win - a.win);

  const topPick = byPick[0];
  const topWin = byWin[0];
  const topBan = byBan[0];

  const activity = DEMO_ACTIVITY.map((matches, i) => ({ day: fmt(i + 1), matches }));

  return (
    <div className="space-y-10">
      <section className="electric glass relative overflow-hidden rounded-3xl p-7 md:p-10">
        <LightningArc className="absolute -bottom-4 -left-16 h-44 w-[420px] opacity-80 md:left-auto md:right-0" />
        <div className="relative max-w-2xl space-y-5">
          <div className="flex items-center gap-4">
            <GlassIcon icon={Zap} tone="gold" size="lg" />
            <div>
              <h1 className="text-gradient neon text-4xl font-black tracking-tight md:text-5xl">داشبورد</h1>
              <p className="mt-2 text-sm text-nexus-muted">
                بازه زمانی: {DEMO_META.timeRange}، حجم نمونه: {fmt(DEMO_META.totalMatches)} مسابقه
              </p>
            </div>
          </div>
          <DemoBanner />
          <div className="energy-line" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">آمار کلی</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="کل مسابقات" value={fmt(DEMO_META.totalMatches)} icon={Swords} tone="red" />
          <StatCard label="کل بازیکنان" value={fmt(DEMO_META.totalPlayers)} icon={Users} tone="violet" />
          <StatCard label="پچ فعلی" value={DEMO_META.patch} hint="نیازمند اتصال به API" icon={GitBranch} tone="cyan" />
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
            value="—"
            hint="داده حرفه‌ای هنوز متصل نیست"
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
        <div className="grid gap-4 lg:grid-cols-3">
          <TopTable
            title="پرانتخاب‌ترین‌ها"
            icon={Flame}
            tone="red"
            rows={byPick}
            metric="pick"
            note={`حجم نمونه: ${fmt(DEMO_META.totalMatches)} مسابقه، ${DEMO_META.timeRange}`}
          />
          <TopTable
            title="بیشترین نرخ برد"
            icon={Crown}
            tone="gold"
            rows={byWin}
            metric="win"
            note={`فقط قهرمان‌های با حداقل ${fmt(MIN_RELIABLE_MATCHES)} بازی، ${DEMO_META.timeRange}`}
          />
          <TopTable
            title="بیشترین بن"
            icon={Ban}
            tone="violet"
            rows={byBan}
            metric="ban"
            note={`حجم نمونه: ${fmt(DEMO_META.totalMatches)} مسابقه، ${DEMO_META.timeRange}`}
          />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="electric glass space-y-5 rounded-2xl p-5 md:p-6 lg:col-span-2">
          <div className="flex items-center gap-3">
            <GlassIcon icon={Activity} tone="red" size="sm" />
            <div>
              <h2 className="text-lg font-bold">فعالیت مسابقات در ۱۴ روز اخیر</h2>
              <p className="text-sm text-nexus-muted">تعداد مسابقات تحلیل‌شده در هر روز (نمایشی)</p>
            </div>
          </div>
          <ActivityChart data={activity} />
        </div>

        <div className="electric glass rounded-2xl p-5 md:p-6">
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
                <li
                  key={t.name}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-2 text-sm" dir="ltr">
                    <Icon size={14} className={up ? "text-emerald-300" : "text-rose-400"} />
                    {t.name}
                  </span>
                  <span className={`font-bold tabular-nums ${up ? "text-emerald-300" : "text-rose-400"}`}>
                    {up ? "+" : ""}
                    {t.change.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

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
