import { DEMO_HEROES, DEMO_META, type Attr, type AttackType, type HeroStat } from "@/lib/demo-data";
import { odFetch, OpenDotaError } from "@/lib/opendota/client";
import { heroStatsSchema } from "@/lib/opendota/schema";
import { z } from "zod";

export type Snapshot = {
  mode: "live" | "demo";
  heroes: HeroStat[];
  meta: {
    totalMatches: number;
    totalPlayers: number | null;
    patch: string;
    timeRange: string;
    proMatches: number | null;
  };
  fetchedAt: string;
  error?: string;
};

const BRACKETS = [1, 2, 3, 4, 5, 6, 7, 8];
const ATTR_MAP: Record<string, Attr> = { str: "str", agi: "agi", int: "int", all: "uni" };

const patchSchema = z.array(z.object({ name: z.string() }));

/** آخرین پچ ثبت‌شده در OpenDota. خطای آن نباید بقیهٔ داده را از کار بیندازد. */
async function latestPatch() {
  try {
    const list = await odFetch("/constants/patch", patchSchema, 21600);
    return list[list.length - 1]?.name ?? "نامشخص";
  } catch {
    return "نامشخص";
  }
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

/** مجموع انتخاب یا برد در همهٔ بریکت‌های رتبه‌ای (مسابقات عمومی) */
function publicSum(raw: Record<string, unknown>, kind: "pick" | "win") {
  return BRACKETS.reduce((sum, b) => sum + num(raw[`${b}_${kind}`]), 0);
}

function demoSnapshot(error?: string): Snapshot {
  return {
    mode: "demo",
    heroes: DEMO_HEROES,
    meta: {
      totalMatches: DEMO_META.totalMatches,
      totalPlayers: DEMO_META.totalPlayers,
      patch: DEMO_META.patch,
      timeRange: DEMO_META.timeRange,
      proMatches: null,
    },
    fetchedAt: new Date().toISOString(),
    error,
  };
}

/**
 * داده‌ی اصلی سایت. اگر OpenDota در دسترس نباشد یا پاسخ غیرمنتظره باشد،
 * به داده‌ی نمایشی برمی‌گردد و علت خطا را برای کاربر و لاگ سرور نگه می‌دارد.
 */
export async function getSnapshot(): Promise<Snapshot> {
  try {
    const raw = await odFetch("/heroStats", heroStatsSchema);

    const rows = raw
      .map((r) => {
        const rec = r as unknown as Record<string, unknown>;
        return {
          name: r.localized_name,
          attr: ATTR_MAP[r.primary_attr] ?? "uni",
          attack: (r.attack_type.toLowerCase() === "ranged" ? "ranged" : "melee") as AttackType,
          publicPick: publicSum(rec, "pick"),
          publicWin: publicSum(rec, "win"),
          img: typeof rec.img === "string" ? `https://cdn.cloudflare.steamstatic.com${rec.img.replace(/\?$/, "")}` : undefined,
          brackets: BRACKETS.map((b) => [num(rec[`${b}_pick`]), num(rec[`${b}_win`])] as [number, number]),
          proPick: r.pro_pick,
          proBan: r.pro_ban,
        };
      })
      .filter((r) => r.publicPick > 0);

    if (rows.length === 0) throw new OpenDotaError("پاسخ heroStats خالی بود");

    // هر مسابقه ۱۰ انتخاب قهرمان دارد، پس تعداد مسابقات از مجموع انتخاب‌ها به دست می‌آید.
    const totalPublicPicks = rows.reduce((s, r) => s + r.publicPick, 0);
    const totalProPicks = rows.reduce((s, r) => s + r.proPick, 0);
    const totalMatches = Math.round(totalPublicPicks / 10);
    const proMatches = Math.round(totalProPicks / 10);

    const heroes: HeroStat[] = rows.map((r) => ({
      name: r.name,
      attr: r.attr,
      attack: r.attack,
      pick: totalMatches ? (r.publicPick / totalMatches) * 100 : 0,
      win: r.publicPick ? (r.publicWin / r.publicPick) * 100 : 0,
      // نرخ بن فقط از مسابقات حرفه‌ای قابل محاسبه است
      ban: proMatches ? (r.proBan / proMatches) * 100 : 0,
      matches: r.publicPick,
      proPick: r.proPick,
      img: r.img,
      brackets: r.brackets,
    }));

    return {
      mode: "live",
      heroes,
      meta: {
        totalMatches,
        totalPlayers: null,
        patch: await latestPatch(),
        timeRange: "داده‌ی جاری OpenDota (بازه‌ی زمانی از سوی منبع)",
        proMatches,
      },
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "خطای ناشناخته";
    console.error("[OpenDota] fallback to demo:", message);
    return demoSnapshot(message);
  }
}
