import { MIN_RELIABLE_MATCHES } from "@/lib/demo-data";

export default function SampleNote({ matches }: { matches: number }) {
  const ok = matches >= MIN_RELIABLE_MATCHES;
  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
        ok ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"
      }`}
    >
      {ok ? "نمونه کافی" : "نمونه کم"}
    </span>
  );
}
