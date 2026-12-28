import { Tv } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";

export default function MatchesPage() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Tv} tone="violet" title="مسابقات" description="جست‌وجو و بررسی جزئیات مسابقات." />
      <EmptyState
        icon={Tv}
        tone="violet"
        title="مسابقه‌ای برای نمایش نیست"
        body="با اتصال به OpenDota، می‌توانید با شناسه‌ی مسابقه جست‌وجو کنید و جزئیات کامل آن را ببینید."
        items={["جست‌وجو با شناسه مسابقه", "فیلتر بر اساس پچ و قهرمان", "فیلتر بر اساس مدت و نتیجه", "تیم رادیانت و دایر"]}
      />
    </div>
  );
}
