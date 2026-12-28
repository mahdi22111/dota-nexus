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
          <CartesianGrid stroke="#26262f" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#8b8b99", fontSize: 11 }}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={64}
          />
          <YAxis tick={{ fill: "#8b8b99", fontSize: 11 }} unit="%" />
          <Tooltip
            cursor={{ fill: "rgba(56,189,248,0.06)" }}
            contentStyle={{
              background: "#121217",
              border: "1px solid #26262f",
              borderRadius: 8,
              color: "#e8e8ee",
            }}
            formatter={(value) => [`${value}%`, "نرخ انتخاب"]}
          />
          <Bar dataKey="pick" radius={[4, 4, 0, 0]}>
            {sorted.map((h, i) => (
              <Cell key={h.name} fill={i < 3 ? "#e0393e" : "#38bdf8"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
