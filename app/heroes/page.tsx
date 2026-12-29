import { Shield } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import HeroGrid from "@/components/HeroGrid";
import DemoBanner from "@/components/DemoBanner";
import { getSnapshot } from "@/lib/data";

export const revalidate = 3600;

export default async function HeroesPage() {
  const snap = await getSnapshot();
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Shield}
        tone="red"
        title="قهرمان‌ها"
        description="فهرست قهرمان‌ها بر اساس ویژگی اصلی و برد. برای دیدن جزئیات هر قهرمان روی کارت آن کلیک کنید."
      >
        <DemoBanner mode={snap.mode} fetchedAt={snap.fetchedAt} error={snap.error} />
      </PageHeader>
      <HeroGrid heroes={snap.heroes} />
    </div>
  );
}
