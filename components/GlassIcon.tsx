import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

export type Tone = "red" | "violet" | "cyan" | "gold";

const TONES: Record<Tone, string> = {
  red: "224 57 62",
  violet: "139 92 246",
  cyan: "56 189 248",
  gold: "250 204 21",
};

const BOX = { sm: "h-9 w-9", md: "h-11 w-11", lg: "h-14 w-14" };
const ICON = { sm: 16, md: 20, lg: 26 };

type Props = {
  icon: LucideIcon;
  tone?: Tone;
  size?: keyof typeof BOX;
  className?: string;
};

export default function GlassIcon({ icon: Icon, tone = "red", size = "md", className = "" }: Props) {
  const rgb = TONES[tone];
  const style = { "--rgb": rgb, color: `rgb(${rgb})` } as CSSProperties;
  return (
    <span className={`glass-icon ${BOX[size]} ${className}`} style={style}>
      <Icon
        size={ICON[size]}
        strokeWidth={2}
        className="relative z-10"
        style={{ filter: `drop-shadow(0 0 6px rgb(${rgb} / 0.9))` }}
      />
    </span>
  );
}
