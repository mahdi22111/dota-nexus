import { pageMeta } from "@/lib/seo";
import { Package } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";

export default function ItemsPage() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Package} tone="cyan" title="آیتم‌ها" description="آمار خرید، نرخ برد و زمان‌بندی آیتم‌ها." />
      <EmptyState
        icon={Package}
        tone="cyan"
        title="آمار آیتم‌ها هنوز متصل نیست"
        body="نرخ خرید و برد آیتم‌ها از داده‌ی مسابقات واقعی محاسبه می‌شود. تا آن زمان این بخش خالی می‌ماند."
        items={["پرخریدترین آیتم‌ها", "نرخ برد هر آیتم", "زمان‌بندی خرید", "ترکیب‌های رایج"]}
      />
    </div>
  );
}

export const metadata = pageMeta("آیتم‌های Dota 2", "آمار خرید و برد آیتم‌های Dota 2 (به‌زودی)", "/items", false);
