import { Swords } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import HeroGrid from "@/components/HeroGrid";
import DemoBanner from "@/components/DemoBanner";
import { DEMO_HEROES } from "@/lib/demo-data";

export default function HeroesPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Swords}
        tone="red"
        title="قهرمان‌ها"
        description="فهرست قهرمان‌ها بر اساس ویژگی اصلی و برد. برای دیدن جزئیات هر قهرمان روی کارت آن کلیک کنید."
      >
        <DemoBanner />
      </PageHeader>
      <HeroGrid heroes={DEMO_HEROES} />
    </div>
  );
}
