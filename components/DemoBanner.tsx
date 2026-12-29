import { fmtDate } from "@/lib/format";

type Props = {
  mode?: "live" | "demo";
  fetchedAt?: string;
  error?: string;
};

export default function DemoBanner({ mode = "demo", fetchedAt, error }: Props) {
  if (mode === "live") {
    return (
      <div className="glass flex items-start gap-3 rounded-xl border-emerald-400/30 px-4 py-3 text-sm">
        <span className="mt-1.5 h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
        <p className="text-nexus-muted">
          <span className="font-bold text-nexus-text">داده‌ی زنده از OpenDota</span>
          {fetchedAt && <> · آخرین دریافت: {fmtDate(fetchedAt)}</>}
        </p>
      </div>
    );
  }

  return (
    <div className="glass flex items-start gap-3 rounded-xl border-nexus-red/30 px-4 py-3 text-sm">
      <span className="mt-1.5 h-2 w-2 shrink-0 animate-pulse rounded-full bg-nexus-red" />
      <p className="text-nexus-muted">
        این صفحه در <span className="font-bold text-nexus-text">حالت نمایشی</span> است و اعداد آن واقعی نیستند.
        {error && (
          <span className="mt-1 block text-xs text-amber-300">اتصال به OpenDota برقرار نشد: {error}</span>
        )}
      </p>
    </div>
  );
}
