"use client";
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AdvChart({ gold, xp }: { gold: number[]; xp: number[] }) {
  const data = gold.map((g, i) => ({ min: i, gold: g, xp: xp[i] }));
  return (
    <div className="h-72" dir="ltr">
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="min" stroke="#c3a3a9" unit="m" />
          <YAxis stroke="#c3a3a9" />
          <ReferenceLine y={0} stroke="#3d2028" />
          <Tooltip contentStyle={{ background: "#190e12", border: "1px solid #3d2028" }} />
          <Line dataKey="gold" name="Gold" stroke="#ff3b47" dot={false} />
          <Line dataKey="xp" name="XP" stroke="#ff9a7a" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
