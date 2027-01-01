"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { heroSlug } from "@/lib/demo-data";

export default function QuickSearch({ heroes }: { heroes: string[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const text = q.trim();
  const results = /^\d+$/.test(text)
    ? [{ label: `Match ${text}`, href: `/matches?id=${text}` }, { label: `Player ${text}`, href: `/players?id=${text}` }]
    : heroes.filter((h) => h.toLowerCase().includes(text.toLowerCase())).slice(0, 7).map((h) => ({ label: h, href: `/heroes/${heroSlug(h)}` }));
  const go = (href: string) => { dialog.current?.close(); setQ(""); router.push(href); };

  return (
    <>
      <button onClick={() => dialog.current?.showModal()} className="cta fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full px-4 py-3 text-sm text-white" aria-label="جست‌وجوی سریع">
        <Search size={16} /> <span dir="ltr">Ctrl K</span>
      </button>
      <dialog ref={dialog} dir="ltr" className="mx-auto mt-24 w-[min(32rem,92vw)] rounded-2xl border border-nexus-border bg-nexus-surface p-3 text-nexus-text backdrop:bg-black/70">
        <form onSubmit={(e) => { e.preventDefault(); if (results[0]) go(results[0].href); }}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Hero, Match ID or Player ID" className="w-full rounded-lg bg-white/5 px-4 py-3 outline-none" />
        </form>
        {results.map((r) => <button key={r.href} onClick={() => go(r.href)} className="block w-full rounded-lg px-4 py-2 text-left hover:bg-white/10">{r.label}</button>)}
      </dialog>
    </>
  );
}
