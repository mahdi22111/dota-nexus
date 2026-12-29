import { pageMeta } from "@/lib/seo";
import { Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";

export default function PlayersPage() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Users} tone="cyan" title="بازیکنان" description="جست‌وجوی بازیکن و مشاهدهٔ مسابقات اخیر او." />
      <EmptyState
        icon={Users}
        tone="cyan"
        title="جست‌وجوی بازیکن هنوز فعال نیست"
        body="با شناسه‌ی حساب Dota 2 می‌توانید پروفایل، مسابقات اخیر و قهرمان‌های پرکاربرد هر بازیکن را ببینید. این بخش پس از اتصال به API فعال می‌شود."
        items={["جست‌وجو با شناسه‌ی حساب", "مسابقات اخیر", "قهرمان‌های پرکاربرد", "نرخ برد شخصی"]}
      />
    </div>
  );
}

export const metadata = pageMeta("بازیکنان Dota 2", "جست‌وجوی بازیکنان Dota 2 (به‌زودی)", "/players", false);
