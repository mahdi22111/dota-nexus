import { z } from "zod";
import { odFetch } from "@/lib/opendota/client";

/** از دید heroId: تعداد بازی و برد او مقابل هر حریف (نمونهٔ مسابقات حرفه‌ای OpenDota) */
export const getMatchups = (heroId: number) =>
  odFetch(`/heroes/${heroId}/matchups`, z.array(z.object({ hero_id: z.number(), games_played: z.number(), wins: z.number() })), 21600);

/** نرخ برد هموارشده به سمت ۵۰٪ تا نمونهٔ کوچک اغراق نشود */
export const smooth = (wins: number, games: number) => ((wins + 10) / (games + 20)) * 100;

/** برد و باخت هم‌تیمی‌ها با heroهای تیم شما در مسابقات حرفه‌ای ۱۸۰ روز اخیر. ids باید از قبل اعتبارسنجی شده باشند. */
export function getSynergy(ids: number[]) {
  const sql = `select b.hero_id, count(*) as games, sum(case when (a.player_slot<128)=m.radiant_win then 1 else 0 end) as wins
    from player_matches a join player_matches b on a.match_id=b.match_id and a.hero_id<>b.hero_id and (a.player_slot<128)=(b.player_slot<128)
    join matches m on m.match_id=a.match_id
    where a.hero_id in (${ids.map(Math.trunc).join(",")}) and m.start_time > extract(epoch from now() - interval '180 days')
    group by b.hero_id`;
  return odFetch(`/explorer?sql=${encodeURIComponent(sql)}`, z.object({ rows: z.array(z.object({ hero_id: z.coerce.number(), games: z.coerce.number(), wins: z.coerce.number() })) }), 21600);
}
