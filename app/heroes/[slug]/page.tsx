import { heroImg } from "@/lib/heroImg";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Ban, Crown, Swords, Target } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import SampleNote from "@/components/SampleNote";
import DemoBanner from "@/components/DemoBanner";
import { getSnapshot } from "@/lib/data";
import { ATTACK_LABEL, ATTR_LABEL, MIN_RELIABLE_MATCHES, heroSlug } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";

export const revalidate = 3600;

export default async function HeroDetailPage({ params }: { params: { slug: string } }) {
  const snap = await getSnapshot();
  const hero = snap.heroes.find((h) => heroSlug(h.name) === params.slug);
  if (!hero) notFound();

  const reliable = hero.matches >= MIN_RELIABLE_MATCHES;
  const tone = hero.attr === "str" ? "red" : hero.attr === "agi" ? "cyan" : hero.attr === "int" ? "violet" : "gold";

  return (
    <div className="space-y-8">
      <Link href="/heroes" className="text-sm text-nexus-muted transition-colors hover:text-nexus-text">
        بازگشت به فهرست قهرمان‌ها
      </Link>

      <PageHeader
        icon={Swords}
        tone={tone}
        title={hero.name}
        description={`${ATTR_LABEL[hero.attr]}، ${ATTACK_LABEL[hero.attack]}`}
      >
        <DemoBanner mode={snap.mode} fetchedAt={snap.fetchedAt} error={snap.error} />
      </PageHeader>

      <img src={heroImg(hero)} alt={hero.name} width={384} height={216} className="rounded-2xl border border-white/10" />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="نرخ انتخاب" value={pct(hero.pick)} icon={Target} tone="red" />
        <StatCard label="نرخ برد" value={pct(hero.win)} hint={`${fmt(hero.matches)} بازی`} icon={Crown} tone="gold" />
        <StatCard label="نرخ بن" value={pct(hero.ban)} icon={Ban} tone="violet" />
        <StatCard label="تعداد مسابقات" value={fmt(hero.matches)} icon={Swords} tone="cyan" />
      </section>

      <section className="glass flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">اعتبار این آمار</p>
          <p className="mt-1 text-sm leading-7 text-nexus-muted">
            {reliable
              ? `این قهرمان بیش از ${fmt(MIN_RELIABLE_MATCHES)} بازی دارد و نرخ برد آن قابل اتکاست.`
              : `تعداد بازی این قهرمان کمتر از ${fmt(MIN_RELIABLE_MATCHES)} است. نرخ برد آن را با احتیاط بخوانید.`}
          </p>
        </div>
        <SampleNote matches={hero.matches} />
      </section>

      <EmptyState
        icon={Target}
        tone="gold"
        title="تحلیل‌های عمیق‌تر هنوز فعال نیستند"
        body="این بخش‌ها به داده‌ی مسابقات تک‌تک نیاز دارند. OpenDota در endpoint فعلی این اطلاعات را جمع‌بندی‌شده می‌دهد، پس تا اضافه شدن منبع جدید، چیزی ساخته یا تخمین زده نمی‌شود."
        items={[
          "نرخ برد بر اساس رده‌ی رتبه‌بندی",
          "عملکرد بر اساس موقعیت (پوزیشن ۱ تا ۵)",
          "ساخت آیتم و مهارت‌های محبوب",
          "قهرمان‌های مقابل و هم‌تیمی",
        ]}
      />
    </div>
  );
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const snap = await getSnapshot();
  const hero = snap.heroes.find((h) => heroSlug(h.name) === params.slug);
  if (!hero) return { title: "قهرمان پیدا نشد" };
  return pageMeta(
    `${hero.name}، آمار و نرخ برد در Dota 2`,
    `آمار ${hero.name} در Dota 2: نرخ انتخاب ${pct(hero.pick)}، نرخ برد ${pct(hero.win)} و نرخ بن ${pct(hero.ban)}.`,
    `/heroes/${heroSlug(hero.name)}`,
    snap.mode === "live" && hero.matches >= MIN_RELIABLE_MATCHES,
  );
}
