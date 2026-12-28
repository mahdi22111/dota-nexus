import type { LucideIcon } from "lucide-react";
import GlassIcon, { type Tone } from "@/components/GlassIcon";

type Props = {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  tone: Tone;
};

export default function StatCard({ label, value, hint, icon, tone }: Props) {
  return (
    <div className="electric stat-card glass rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-nexus-muted">{label}</p>
          <p className="text-gradient mt-3 truncate text-3xl font-black tabular-nums">{value}</p>
        </div>
        <GlassIcon icon={icon} tone={tone} />
      </div>
      {hint && <p className="mt-3 text-xs text-nexus-muted">{hint}</p>}
    </div>
  );
}
