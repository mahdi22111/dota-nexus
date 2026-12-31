"use client";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Game } from "@/lib/data/performance";

const METRICS = ["GPM", "XPM", "KDA", "Win Rate"] as const;

export default function Timeline({ games }: { games: Game[] }) {
  const [metric, setMetric] = useState<(typeof METRICS)[number]>("Win Rate");
  const [days, setDays] = useState(7);
  const groups = new Map<string, Game[]>();
  [...games].sort((a, b) => a.start_time - b.start_time).forEach((g) => {
    const date = new Date(g.start_time * 1000);
    // هفته از دوشنبه (UTC)
    if (days === 7) date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
    const key = date.toISOString().slice(0, days === 7 ? 10 : 7);
    groups.set(key, [...(groups.get(key) ?? []), g]);
  });
  const data = [...groups].map(([period, list]) => {
    const known = list.filter((g) => g.radiant_win != null);
    const avg = (f: (g: Game) => number, l = list) => Math.round((l.reduce((s, g) => s + f(g), 0) / Math.max(l.length, 1)) * 10) / 10;
    const value = metric === "GPM" ? avg((g) => g.gold_per_min) : metric === "XPM" ? avg((g) => g.xp_per_min)
      : metric === "KDA" ? avg((g) => (g.kills + g.assists) / Math.max(g.deaths, 1))
      : avg((g) => ((g.player_slot < 128) === g.radiant_win ? 100 : 0), known);
    return { period, value, games: list.length };
  });
  const btn = (on: boolean) => `rounded-lg px-3 py-1.5 text-sm ${on ? "bg-nexus-red text-white" : "bg-white/5"}`;
  return (
    <div className="glass space-y-4 rounded-2xl p-5">
      <h3 className="font-bold">Performance Timeline</h3>
      <div className="flex flex-wrap gap-2" dir="ltr">
        {METRICS.map((m) => <button key={m} onClick={() => setMetric(m)} className={btn(m === metric)}>{m}</button>)}
        <button onClick={() => setDays(days === 7 ? 30 : 7)} className={btn(false)}>{days === 7 ? "Weekly" : "Monthly"}</button>
      </div>
      <div className="h-64" dir="ltr">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid stroke="#272c3a" vertical={false} />
            <XAxis dataKey="period" stroke="#969db0" fontSize={11} />
            <YAxis stroke="#969db0" fontSize={11} />
            <Tooltip contentStyle={{ background: "#12151d", border: "1px solid #272c3a" }} />
            <Area dataKey="value" name={metric} type="monotone" stroke="#e5484d" fill="#e5484d" fillOpacity={0.18} dot />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-nexus-muted">تا ۲۰۰ مسابقهٔ اخیر. دوره‌هایی که بازی کمی دارند قابل اتکا نیستند.</p>
    </div>
  );
}
