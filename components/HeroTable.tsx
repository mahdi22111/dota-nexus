"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { HeroStat } from "@/lib/demo-data";
import { MIN_RELIABLE_MATCHES, heroSlug } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";
import SampleNote from "@/components/SampleNote";

type Key = "pick" | "win" | "ban" | "matches";

const COLS: { key: Key; label: string }[] = [
  { key: "pick", label: "نرخ انتخاب" },
  { key: "win", label: "نرخ برد" },
  { key: "ban", label: "نرخ بن" },
  { key: "matches", label: "تعداد بازی" },
];

export default function HeroTable({ heroes }: { heroes: HeroStat[] }) {
  const [sortKey, setSortKey] = useState<Key>("pick");
  const [desc, setDesc] = useState(true);

  const rows = useMemo(
    () => [...heroes].sort((a, b) => (desc ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey])),
    [heroes, sortKey, desc],
  );

  function sortBy(key: Key) {
    if (key === sortKey) setDesc(!desc);
    else {
      setSortKey(key);
      setDesc(true);
    }
  }

  const Arrow = desc ? ArrowDown : ArrowUp;

  return (
    <div className="glass overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[680px] text-sm">
        <thead>
          <tr className="border-b border-nexus-border text-xs text-nexus-muted">
            <th className="px-4 py-3 text-right font-medium">قهرمان</th>
            {COLS.map((c) => (
              <th key={c.key} className="px-4 py-3 text-left font-medium">
                <button
                  onClick={() => sortBy(c.key)}
                  className="inline-flex items-center gap-1 transition-colors hover:text-nexus-text"
                >
                  {c.label}
                  {sortKey === c.key && <Arrow size={12} />}
                </button>
              </th>
            ))}
            <th className="px-4 py-3 text-left font-medium">اعتبار نمونه</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((h) => {
            const reliable = h.matches >= MIN_RELIABLE_MATCHES;
            return (
              <tr key={h.name} className="border-b border-nexus-border/50 last:border-0 transition-colors hover:bg-white/[0.03]">
                <td className="px-4 py-3">
                  <Link href={`/heroes/${heroSlug(h.name)}`} className="font-medium transition-colors hover:text-nexus-red" dir="ltr">
                    {h.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-left font-bold tabular-nums">{pct(h.pick)}</td>
                <td className={`px-4 py-3 text-left font-bold tabular-nums ${reliable ? "" : "text-nexus-muted"}`}>
                  {pct(h.win)}
                </td>
                <td className="px-4 py-3 text-left font-bold tabular-nums">{pct(h.ban)}</td>
                <td className="px-4 py-3 text-left tabular-nums text-nexus-muted">{fmt(h.matches)}</td>
                <td className="px-4 py-3 text-left">
                  <SampleNote matches={h.matches} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
