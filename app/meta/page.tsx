import { pageMeta } from "@/lib/seo";
import { Gauge } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import HeroTable from "@/components/HeroTable";
import DemoBanner from "@/components/DemoBanner";
import { getSnapshot } from "@/lib/data";
import { fmt } from "@/lib/format";

export const revalidate = 3600;

export default async function MetaPage() {
  const snap = await getSnapshot();
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Gauge}
        tone="violet"
        title="متای بازی"
        description="جدول کامل قهرمان‌ها با نرخ انتخاب، برد و بن. روی هر ستون کلیک کنید تا مرتب شود. نرخ برد قهرمان‌های با نمونهٔ کم کم‌رنگ نشان داده می‌شود."
      >
        <DemoBanner mode={snap.mode} fetchedAt={snap.fetchedAt} error={snap.error} />
        <p className="text-sm text-nexus-muted">
          بازه زمانی: {snap.meta.timeRange}، پچ: {snap.meta.patch}، حجم نمونه: {fmt(snap.meta.totalMatches)} مسابقه
        </p>
      </PageHeader>
      <HeroTable heroes={snap.heroes} />
    </div>
  );
}

export async function generateMetadata() {
  const snap = await getSnapshot();
  return pageMeta(
    "متای Dota 2",
    "جدول کامل متای Dota 2 با نرخ انتخاب، نرخ برد و نرخ بن هر قهرمان، به‌روز و به فارسی.",
    "/meta",
    snap.mode === "live",
  );
}
