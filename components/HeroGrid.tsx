"use client";
import { heroImg } from "@/lib/heroImg";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Swords } from "lucide-react";
import GlassIcon, { type Tone } from "@/components/GlassIcon";
import SampleNote from "@/components/SampleNote";
import type { Attr, HeroStat } from "@/lib/demo-data";
import { ATTACK_LABEL, ATTR_LABEL, heroSlug } from "@/lib/demo-data";
import { fmt, pct } from "@/lib/format";

const ATTR_TONE: Record<Attr, Tone> = { str: "red", agi: "cyan", int: "violet", uni: "gold" };
const ATTRS: ("all" | Attr)[] = ["all", "str", "agi", "int", "uni"];

export default function HeroGrid({ heroes }: { heroes: HeroStat[] }) {
  const [query, setQuery] = useState("");
  const [attr, setAttr] = useState<"all" | Attr>("all");

  const filtered = useMemo(
    () =>
      heroes.filter(
        (h) =>
          (attr === "all" || h.attr === attr) && h.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [heroes, query, attr],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="glass flex items-center gap-2 rounded-xl px-4 py-2.5 md:w-80">
          <Search size={16} className="text-nexus-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجوی قهرمان"
            dir="ltr"
            className="w-full bg-transparent text-sm outline-none placeholder:text-nexus-muted"
          />
        </label>
        <div className="flex gap-2">
          {ATTRS.map((a) => (
            <button
              key={a}
              onClick={() => setAttr(a)}
              className={`rounded-xl px-3.5 py-2 text-sm transition-colors ${
                attr === a ? "bg-white/[0.12] text-nexus-text" : "text-nexus-muted hover:bg-white/[0.05]"
              }`}
            >
              {a === "all" ? "همه" : ATTR_LABEL[a]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="glass rounded-2xl p-8 text-center text-sm text-nexus-muted">قهرمانی با این فیلتر پیدا نشد.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((h) => (
            <Link
              key={h.name}
              href={`/heroes/${heroSlug(h.name)}`}
              className="tilt electric glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <img src={heroImg(h)} alt={h.name} loading="lazy" className="mb-4 aspect-video w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="flex items-start justify-between gap-3">
                <GlassIcon icon={Swords} tone={ATTR_TONE[h.attr]} />
                <SampleNote matches={h.matches} />
              </div>
              <h3 className="mt-4 text-lg font-bold" dir="ltr">
                {h.name}
              </h3>
              <p className="text-xs text-nexus-muted">
                {ATTR_LABEL[h.attr]}، {ATTACK_LABEL[h.attack]}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white/[0.03] py-2">
                  <p className="text-[11px] text-nexus-muted">انتخاب</p>
                  <p className="font-bold tabular-nums">{pct(h.pick)}</p>
                </div>
                <div className="rounded-lg bg-white/[0.03] py-2">
                  <p className="text-[11px] text-nexus-muted">برد</p>
                  <p className="font-bold tabular-nums">{pct(h.win)}</p>
                </div>
                <div className="rounded-lg bg-white/[0.03] py-2">
                  <p className="text-[11px] text-nexus-muted">بن</p>
                  <p className="font-bold tabular-nums">{pct(h.ban)}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-nexus-muted tabular-nums">{fmt(h.matches)} بازی</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
