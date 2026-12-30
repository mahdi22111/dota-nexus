"use client";
import { heroImg } from "@/lib/heroImg";
import { useState } from "react";
import Link from "next/link";
import { MIN_RELIABLE_MATCHES, heroSlug, type HeroStat } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";
import { wilson } from "@/lib/stats";
import SampleNote from "@/components/SampleNote";

const BRACKETS = ["Herald", "Guardian", "Crusader", "Archon", "Legend", "Ancient", "Divine", "Immortal"];
const COLS = [["pick", "نرخ انتخاب"], ["win", "نرخ برد"], ["ban", "بن (حرفه‌ای)"], ["matches", "تعداد بازی"]] as const;
type Key = (typeof COLS)[number][0];

export default function HeroTable({ heroes }: { heroes: HeroStat[] }) {
  const [bracket, setBracket] = useState(-1);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: Key; desc: boolean }>({ key: "pick", desc: true });

  const hasBrackets = heroes.some((h) => h.brackets);
  const total = bracket < 0 ? 0 : heroes.reduce((s, h) => s + (h.brackets?.[bracket]?.[0] ?? 0), 0) / 10;
  const scoped = heroes.map((h) => {
    if (bracket < 0) return h;
    const [games, wins] = h.brackets?.[bracket] ?? [0, 0];
    return { ...h, matches: games, pick: total ? (games / total) * 100 : 0, win: games ? (wins / games) * 100 : 0 };
  });
  // مرتب‌سازی نرخ برد بر پایهٔ کران پایین ویلسون است تا نمونهٔ کوچک بالا نیاید
  const value = (h: HeroStat) => (sort.key === "win" ? wilson(h.win, h.matches).low : h[sort.key]);
  const rows = scoped
    .filter((h) => h.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort.desc ? value(b) - value(a) : value(a) - value(b)));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجوی قهرمان"
          className="glass rounded-xl px-4 py-2 text-sm outline-none" />
        <select value={bracket} onChange={(e) => setBracket(Number(e.target.value))} disabled={!hasBrackets}
          aria-label="رده" className="rounded-xl border border-nexus-border bg-nexus-surface px-4 py-2 text-sm disabled:opacity-50">
          <option value={-1}>همهٔ رده‌ها</option>
          {BRACKETS.map((b, i) => <option key={b} value={i}>{b}</option>)}
        </select>
      </div>
      <div className="glass overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-nexus-border text-xs text-nexus-muted">
              <th className="px-4 py-3 text-right">قهرمان</th>
              {COLS.map(([key, label]) => (
                <th key={key} className="px-4 py-3 text-left">
                  <button onClick={() => setSort({ key, desc: sort.key === key ? !sort.desc : true })}>
                    {label} {sort.key === key && (sort.desc ? "↓" : "↑")}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 text-left">اعتبار نمونه</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((h) => {
              const ci = wilson(h.win, h.matches);
              return (
                <tr key={h.name} className="border-b border-nexus-border/50 hover:bg-white/[0.04]">
                  <td className="px-4 py-2" dir="ltr">
                    <Link href={`/heroes/${heroSlug(h.name)}`} className="flex items-center gap-3 font-medium">
                      {<img src={heroImg(h)} alt="" loading="lazy" width={64} height={36} className="rounded-md" />}
                      {h.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2 text-left">{pct(h.pick)}</td>
                  <td className={`px-4 py-2 text-left font-bold ${h.matches < MIN_RELIABLE_MATCHES ? "text-nexus-muted" : ""}`}>
                    {h.matches ? pct(h.win) : "—"}
                    {h.matches > 0 && <span className="block text-xs font-normal text-nexus-muted">±{pct((ci.high - ci.low) / 2)}</span>}
                  </td>
                  <td className="px-4 py-2 text-left">{pct(h.ban)}</td>
                  <td className="px-4 py-2 text-left">{fmt(h.matches)}</td>
                  <td className="px-4 py-2 text-left"><SampleNote matches={h.matches} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
