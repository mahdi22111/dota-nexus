import { pageMeta } from "@/lib/seo";
import { Scale } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CompareView from "@/components/CompareView";
import DemoBanner from "@/components/DemoBanner";
import { getSnapshot } from "@/lib/data";

export const revalidate = 3600;

export default async function ComparePage() {
  const snap = await getSnapshot();
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Scale}
        tone="gold"
        title="مقایسه قهرمان‌ها"
        description="تا سه قهرمان را کنار هم بگذارید تا نرخ انتخاب، برد و بن‌شان را مقایسه کنید."
      >
        <DemoBanner mode={snap.mode} fetchedAt={snap.fetchedAt} error={snap.error} />
      </PageHeader>
      <CompareView heroes={snap.heroes} />
    </div>
  );
}

export async function generateMetadata() {
  const snap = await getSnapshot();
  return pageMeta(
    "مقایسه قهرمان‌های Dota 2",
    "مقایسهٔ نرخ انتخاب، برد و بن تا سه قهرمان Dota 2 کنار هم.",
    "/compare",
    snap.mode === "live",
  );
}
