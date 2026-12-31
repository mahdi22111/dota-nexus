import { z } from "zod";
import { odFetch } from "@/lib/opendota/client";

/** از دید heroId: تعداد بازی و برد او مقابل هر حریف (نمونهٔ مسابقات حرفه‌ای OpenDota) */
export const getMatchups = (heroId: number) =>
  odFetch(`/heroes/${heroId}/matchups`, z.array(z.object({ hero_id: z.number(), games_played: z.number(), wins: z.number() })), 21600);

/** نرخ برد هموارشده به سمت ۵۰٪ تا نمونهٔ کوچک اغراق نشود */
export const smooth = (wins: number, games: number) => ((wins + 10) / (games + 20)) * 100;
