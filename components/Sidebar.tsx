import Link from "next/link";
import {
  Crosshair,
  Fingerprint,
  Gauge,
  Gem,
  Hexagon,
  LayoutDashboard,
  Radio,
  Scale,
  Shield,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import GlassIcon, { type Tone } from "@/components/GlassIcon";

type NavItem = { href: string; label: string; icon: LucideIcon; tone: Tone };

const NAV: NavItem[] = [
  { href: "/", label: "داشبورد", icon: LayoutDashboard, tone: "red" },
  { href: "/meta", label: "متای بازی", icon: Gauge, tone: "violet" },
  { href: "/heroes", label: "قهرمان‌ها", icon: Shield, tone: "red" },
  { href: "/pro", label: "آمار حرفه‌ای‌ها", icon: Trophy, tone: "gold" },
  { href: "/items", label: "آیتم‌ها", icon: Gem, tone: "cyan" },
  { href: "/matches", label: "مسابقات", icon: Radio, tone: "violet" },
  { href: "/players", label: "بازیکنان", icon: Fingerprint, tone: "cyan" },
  { href: "/compare", label: "مقایسه قهرمان‌ها", icon: Scale, tone: "gold" },
  { href: "/draft", label: "راهنمای انتخاب قهرمان", icon: Crosshair, tone: "red" },
];

const row =
  "group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm whitespace-nowrap text-nexus-text transition-colors hover:bg-white/[0.06]";

export default function Sidebar() {
  return (
    <aside className="w-full shrink-0 border-b border-white/[0.06] bg-nexus-bg/60 backdrop-blur-xl md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-s">
      <Link href="/" className="flex items-center gap-3 p-5">
        <GlassIcon icon={Hexagon} tone="red" size="lg" />
        <div>
          <p className="text-gradient neon text-lg font-black tracking-tight">Dota Nexus</p>
          <p className="text-xs text-nexus-muted">تحلیل آماری Dota 2</p>
        </div>
      </Link>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:flex-col md:overflow-visible">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className={row}>
            <GlassIcon icon={item.icon} tone={item.tone} size="sm" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
