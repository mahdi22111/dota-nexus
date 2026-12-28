import { GitCompare } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CompareView from "@/components/CompareView";
import DemoBanner from "@/components/DemoBanner";
import { DEMO_HEROES } from "@/lib/demo-data";

export default function ComparePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        icon={GitCompare}
        tone="gold"
        title="مقایسه قهرمان‌ها"
        description="تا سه قهرمان را کنار هم بگذارید تا نرخ انتخاب، برد و بن‌شان را مقایسه کنید."
      >
        <DemoBanner />
      </PageHeader>
      <CompareView heroes={DEMO_HEROES} />
    </div>
  );
}
