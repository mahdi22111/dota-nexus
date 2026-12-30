"use client";
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AdvChart({ gold, xp }: { gold: number[]; xp: number[] }) {
  const data = gold.map((g, i) => ({ min: i, gold: g, xp: xp[i] }));
  return (
    <div className="h-72" dir="ltr">
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="min" stroke="#969db0" unit="m" />
          <YAxis stroke="#969db0" />
          <ReferenceLine y={0} stroke="#272c3a" />
          <Tooltip contentStyle={{ background: "#12151d", border: "1px solid #272c3a" }} />
          <Line dataKey="gold" name="Gold" stroke="#e5484d" dot={false} />
          <Line dataKey="xp" name="XP" stroke="#e8b85c" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
