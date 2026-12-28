import { Compass } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";

export default function DraftPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        icon={Compass}
        tone="red"
        title="راهنمای انتخاب قهرمان"
        description="بر اساس تیم خودتان و تیم حریف، پیشنهاد قهرمان بگیرید."
      />
      <EmptyState
        icon={Compass}
        tone="red"
        title="پیشنهادها به داده‌ی واقعی نیاز دارند"
        body="پیشنهاد قهرمان فقط از روی آمار مسابقات محاسبه می‌شود. بدون اتصال به داده‌ی واقعی، هیچ پیشنهادی ساخته نمی‌شود."
        items={["تحلیل قهرمان‌های مقابل", "هم‌افزایی تیم", "نقش‌های جاافتاده", "ترکیب آسیب و کنترل"]}
      />
    </div>
  );
}
