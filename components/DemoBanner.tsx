export default function DemoBanner() {
  return (
    <div className="glass flex items-start gap-3 rounded-xl border-nexus-red/30 px-4 py-3 text-sm">
      <span className="mt-1.5 h-2 w-2 shrink-0 animate-pulse rounded-full bg-nexus-red" />
      <p className="text-nexus-muted">
        این صفحه در <span className="font-bold text-nexus-text">حالت نمایشی</span> است و اعداد آن واقعی
        نیستند. پس از اتصال به OpenDota، داده‌های واقعی جایگزین این اعداد می‌شوند.
      </p>
    </div>
  );
}
