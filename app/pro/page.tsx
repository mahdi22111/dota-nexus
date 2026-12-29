import { pageMeta } from "@/lib/seo";
import { Trophy } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";

export default function ProPage() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Trophy} tone="gold" title="آمار حرفه‌ای‌ها" description="مسابقات و عملکرد بازیکنان حرفه‌ای." />
      <EmptyState
        icon={Trophy}
        tone="gold"
        title="داده‌ی حرفه‌ای هنوز متصل نیست"
        body="برای جلوگیری از نمایش آمار ساختگی، این بخش تا اتصال به منبع داده‌ی واقعی خالی می‌ماند. بعد از اتصال، این فیلترها فعال می‌شوند."
        items={["فیلتر بر اساس پچ", "فیلتر بر اساس بازیکن", "فیلتر بر اساس قهرمان", "فیلتر بر اساس موقعیت"]}
      />
    </div>
  );
}

export const metadata = pageMeta("آمار حرفه‌ای‌های Dota 2", "آمار مسابقات و بازیکنان حرفه‌ای Dota 2 (به‌زودی)", "/pro", false);
