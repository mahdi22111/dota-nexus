"use client";

import {
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HeroStat } from "@/lib/demo-data";

export default function HeroPickChart({ data }: { data: HeroStat[] }) {
  const sorted = [...data].sort((a, b) => b.pick - a.pick);

  return (
    <div className="h-72 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sorted} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
          <CartesianGrid stroke="#3d2028" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#c3a3a9", fontSize: 11 }}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={64}
          />
          <YAxis tick={{ fill: "#c3a3a9", fontSize: 11 }} unit="%" />
          <Tooltip
            cursor={{ fill: "rgba(56,189,248,0.06)" }}
            contentStyle={{
              background: "#190e12",
              border: "1px solid #3d2028",
              borderRadius: 8,
              color: "#e8e8ee",
            }}
            formatter={(value) => [`${value}%`, "نرخ انتخاب"]}
          />
          <Bar dataKey="pick" radius={[4, 4, 0, 0]}>
            {sorted.map((h, i) => (
              <Cell key={h.name} fill={i < 3 ? "#ff3b47" : "#ff9a7a"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
