import type { LucideIcon } from "lucide-react";
import GlassIcon, { type Tone } from "@/components/GlassIcon";

type Props = {
  icon: LucideIcon;
  tone?: Tone;
  title: string;
  body: string;
  items?: string[];
};

export default function EmptyState({ icon, tone = "cyan", title, body, items }: Props) {
  return (
    <section className="glass space-y-6 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-4">
        <GlassIcon icon={icon} tone={tone} />
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-1 text-sm leading-7 text-nexus-muted">{body}</p>
        </div>
      </div>
      {items && items.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((t) => (
            <div key={t} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm">
              {t}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
