import { Activity } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import HeroTable from "@/components/HeroTable";
import DemoBanner from "@/components/DemoBanner";
import { DEMO_HEROES, DEMO_META } from "@/lib/demo-data";
import { fmt } from "@/lib/format";

export default function MetaPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Activity}
        tone="violet"
        title="متای بازی"
        description="جدول کامل قهرمان‌ها با نرخ انتخاب، برد و بن. روی هر ستون کلیک کنید تا مرتب شود. نرخ برد قهرمان‌های با نمونهٔ کم کم‌رنگ نشان داده می‌شود."
      >
        <DemoBanner />
        <p className="text-sm text-nexus-muted">
          بازه زمانی: {DEMO_META.timeRange}، پچ: {DEMO_META.patch}، حجم نمونه: {fmt(DEMO_META.totalMatches)} مسابقه
        </p>
      </PageHeader>
      <HeroTable heroes={DEMO_HEROES} />
    </div>
  );
}
