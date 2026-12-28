import type { LucideIcon } from "lucide-react";
import GlassIcon, { type Tone } from "@/components/GlassIcon";

type Props = {
  icon: LucideIcon;
  tone?: Tone;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHeader({ icon, tone = "red", title, description, children }: Props) {
  return (
    <header className="space-y-5">
      <div className="flex items-start gap-4">
        <GlassIcon icon={icon} tone={tone} size="lg" />
        <div className="min-w-0">
          <h1 className="text-gradient neon text-4xl font-black tracking-tight md:text-5xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm leading-7 text-nexus-muted">{description}</p>}
        </div>
      </div>
      {children}
    </header>
  );
}
