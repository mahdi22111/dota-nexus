"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function ActivityChart({ data }: { data: { day: string; matches: number }[] }) {
  return (
    <div className="h-64 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="activity-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e5484d" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#e5484d" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#272c3a" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "#969db0", fontSize: 11 }} />
          <YAxis tick={{ fill: "#969db0", fontSize: 11 }} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
          <Tooltip
            contentStyle={{ background: "#12151d", border: "1px solid #272c3a", borderRadius: 8, color: "#e8e8ee" }}
            formatter={(value) => [Number(value).toLocaleString("fa-IR"), "مسابقه"]}
          />
          <Area type="monotone" dataKey="matches" stroke="#ff7a7d" strokeWidth={2.5} fill="url(#activity-fill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
