/**
 * داده‌های نمایشی (DEMO). این اعداد واقعی نیستند و فقط برای طراحی رابط استفاده می‌شوند.
 * در مرحلهٔ ۳ این فایل با لایهٔ داده‌ای که به OpenDota متصل است جایگزین می‌شود.
 */

export type Attr = "str" | "agi" | "int" | "uni";
export type AttackType = "melee" | "ranged";

export type HeroStat = {
  name: string;
  attr: Attr;
  attack: AttackType;
  pick: number; // نرخ انتخاب (٪)
  win: number; // نرخ برد (٪)
  ban: number; // نرخ بن (٪)
  matches: number; // تعداد مسابقات (حجم نمونه)
  img?: string;
  brackets?: [number, number][]; // [تعداد بازی، برد] برای ۸ رده
  proPick?: number; // تعداد انتخاب در مسابقات حرفه‌ای (اختیاری)
};

export const ATTR_LABEL: Record<Attr, string> = { str: "Strength", agi: "Agility", int: "Intelligence", uni: "Universal" };
export const ATTACK_LABEL: Record<AttackType, string> = { melee: "Melee", ranged: "Ranged" };

export const MIN_RELIABLE_MATCHES = 10000;

export const DEMO_META = {
  totalMatches: 1284530,
  totalPlayers: 412380,
  patch: "نامشخص",
  timeRange: "۳۰ روز گذشته (نمایشی)",
};

export const DEMO_HEROES: HeroStat[] = [
  { name: "Phantom Assassin", attr: "agi", attack: "melee", pick: 12.6, win: 50.9, ban: 4.8, matches: 42900 },
  { name: "Juggernaut", attr: "agi", attack: "melee", pick: 14.2, win: 51.3, ban: 3.1, matches: 48200 },
  { name: "Invoker", attr: "int", attack: "ranged", pick: 11.8, win: 49.6, ban: 9.4, matches: 40100 },
  { name: "Anti-Mage", attr: "agi", attack: "melee", pick: 10.1, win: 48.7, ban: 6.2, matches: 34500 },
  { name: "Lion", attr: "int", attack: "ranged", pick: 9.2, win: 51.0, ban: 5.1, matches: 31200 },
  { name: "Pudge", attr: "str", attack: "melee", pick: 9.5, win: 50.2, ban: 8.0, matches: 32100 },
  { name: "Crystal Maiden", attr: "int", attack: "ranged", pick: 8.7, win: 52.4, ban: 2.5, matches: 29600 },
  { name: "Shadow Fiend", attr: "agi", attack: "ranged", pick: 7.9, win: 47.8, ban: 7.3, matches: 26800 },
  { name: "Tidehunter", attr: "str", attack: "melee", pick: 6.4, win: 53.1, ban: 1.9, matches: 21700 },
  { name: "Earth Spirit", attr: "str", attack: "melee", pick: 5.8, win: 46.5, ban: 3.9, matches: 19700 },
];

export const heroSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export const findHeroBySlug = (slug: string) => DEMO_HEROES.find((h) => heroSlug(h.name) === slug);

/** فعالیت روزانه‌ی مسابقات (نمایشی) */
export const DEMO_ACTIVITY = [
  41200, 43800, 39500, 45100, 47300, 44900, 46200, 52100, 49800, 48300, 51200, 53900, 50600, 55200,
];

/** تغییر نرخ انتخاب نسبت به دورهٔ قبل (نمایشی) */
export const DEMO_TRENDS: { name: string; change: number }[] = [
  { name: "Tidehunter", change: 1.8 },
  { name: "Crystal Maiden", change: 1.2 },
  { name: "Juggernaut", change: 0.6 },
  { name: "Invoker", change: -1.4 },
  { name: "Earth Spirit", change: -0.9 },
  { name: "Shadow Fiend", change: -0.5 },
];
