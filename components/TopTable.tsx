import { heroImg } from "@/lib/heroImg";
import type { LucideIcon } from "lucide-react";
import type { HeroStat } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";
import GlassIcon, { type Tone } from "@/components/GlassIcon";

type Props = {
  title: string;
  icon: LucideIcon;
  tone: Tone;
  rows: HeroStat[];
  metric: "pick" | "win" | "ban";
  note: string;
};

const MEDAL = [
  "from-nexus-red to-red-800 text-white",
  "from-slate-100 to-slate-400 text-black",
  "from-slate-400 to-slate-600 text-black",
];

export default function TopTable({ title, icon, tone, rows, metric, note }: Props) {
  const top = rows.slice(0, 10);
  const max = Math.max(...top.map((r) => r[metric]), 1);

  return (
    <section className="electric glass rounded-2xl p-5">
      <div className="mb-5 flex items-center gap-3">
        <GlassIcon icon={icon} tone={tone} size="sm" />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>

      <ol className="space-y-1">
        {top.map((h, i) => (
          <li
            key={h.name}
            className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-white/[0.04]"
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-black tabular-nums ${
                i < 3 ? `bg-gradient-to-br ${MEDAL[i]}` : "bg-nexus-raised text-nexus-muted"
              }`}
            >
              {fmt(i + 1)}
            </span>

            <img src={heroImg(h)} alt="" width={56} height={32} loading="lazy" className="shrink-0 rounded-md" />

            <div className="min-w-0 flex-1">
              <p className="truncate font-medium" dir="ltr">
                {h.name}
              </p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-nexus-border">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-nexus-red to-nexus-blue transition-all duration-700 group-hover:brightness-125"
                  style={{ width: `${(h[metric] / max) * 100}%` }}
                />
              </div>
            </div>

            <div className="text-left">
              <p className="font-bold tabular-nums">{pct(h[metric])}</p>
              <p className="text-[11px] text-nexus-muted tabular-nums">{fmt(h.matches)} بازی</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-4 border-t border-nexus-border/60 pt-3 text-xs text-nexus-muted">{note}</p>
    </section>
  );
}
