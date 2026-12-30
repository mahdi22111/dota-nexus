"use client";
import { heroImg } from "@/lib/heroImg";
import { useState } from "react";
import type { HeroStat } from "@/lib/demo-data";
import { MIN_RELIABLE_MATCHES } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";
import SampleNote from "@/components/SampleNote";

const MAX_SELECT = 3;
const BAR = ["bg-nexus-red", "bg-nexus-blue", "bg-nexus-purple"];
const TEXT = ["text-nexus-red", "text-nexus-blue", "text-nexus-purple"];

type Metric = { key: "pick" | "win" | "ban"; label: string };
const METRICS: Metric[] = [
  { key: "pick", label: "نرخ انتخاب" },
  { key: "win", label: "نرخ برد" },
  { key: "ban", label: "نرخ بن" },
];

export default function CompareView({ heroes }: { heroes: HeroStat[] }) {
  const [names, setNames] = useState<string[]>([heroes[0].name, heroes[1].name]);

  const selected = names
    .map((n) => heroes.find((h) => h.name === n))
    .filter((h): h is HeroStat => Boolean(h));

  function toggle(name: string) {
    if (names.includes(name)) setNames(names.filter((n) => n !== name));
    else if (names.length < MAX_SELECT) setNames([...names, name]);
  }

  return (
    <div className="space-y-6">
      <div className="glass space-y-3 rounded-2xl p-5">
        <p className="text-sm text-nexus-muted">
          تا {fmt(MAX_SELECT)} قهرمان را انتخاب کنید ({fmt(names.length)} از {fmt(MAX_SELECT)})
        </p>
        <div className="flex flex-wrap gap-2">
          {heroes.map((h) => {
            const on = names.includes(h.name);
            const disabled = !on && names.length >= MAX_SELECT;
            return (
              <button
                key={h.name}
                onClick={() => toggle(h.name)}
                disabled={disabled}
                dir="ltr"
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  on
                    ? "border-white/25 bg-white/[0.12] text-nexus-text"
                    : "border-white/[0.06] text-nexus-muted hover:bg-white/[0.05] disabled:opacity-40"
                }`}
              >
                {h.name}
              </button>
            );
          })}
        </div>
      </div>

      {selected.length === 0 ? (
        <p className="glass rounded-2xl p-8 text-center text-sm text-nexus-muted">
          برای مقایسه حداقل یک قهرمان انتخاب کنید.
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-2xl p-5 lg:col-span-3">
            <div className="flex flex-wrap gap-4">
              {selected.map((h, i) => (
                <div key={h.name} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${BAR[i]}`} />
                  <img src={heroImg(h)} alt="" width={64} height={36} className="rounded-md" />
                  <span className="text-sm font-medium" dir="ltr">
                    {h.name}
                  </span>
                  <SampleNote matches={h.matches} />
                </div>
              ))}
            </div>
          </div>

          {METRICS.map((m) => {
            const max = Math.max(...selected.map((h) => h[m.key]), 1);
            return (
              <div key={m.key} className="glass rounded-2xl p-5">
                <h3 className="mb-4 font-bold">{m.label}</h3>
                <div className="space-y-4">
                  {selected.map((h, i) => {
                    const lowSample = h.matches < MIN_RELIABLE_MATCHES && m.key === "win";
                    return (
                      <div key={h.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className={`text-xs ${TEXT[i]}`} dir="ltr">
                            {h.name}
                          </span>
                          <span className={`font-bold tabular-nums ${lowSample ? "text-nexus-muted" : ""}`}>
                            {pct(h[m.key])}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-nexus-border">
                          <div
                            className={`h-full rounded-full ${BAR[i]} transition-all duration-700`}
                            style={{ width: `${(h[m.key] / max) * 100}%`, opacity: lowSample ? 0.45 : 1 }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs text-nexus-muted">
                  {m.key === "win"
                    ? `نرخ برد فقط برای قهرمان‌های با حداقل ${fmt(MIN_RELIABLE_MATCHES)} بازی قابل اتکاست.`
                    : "مقایسه نسبی بین قهرمان‌های انتخاب‌شده."}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
