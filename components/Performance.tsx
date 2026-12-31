import Timeline from "@/components/Timeline";
import { SKILLS, getHistory, skillRating } from "@/lib/data/performance";

const Ring = ({ value, label, size }: { value: number; label: string; size: number }) => (
  <div className="text-center">
    <div className="mx-auto grid place-items-center rounded-full" style={{ width: size, height: size, background: `conic-gradient(#e5484d, #e8b85c ${value}%, #272c3a ${value}%)` }}>
      <div className="grid h-4/5 w-4/5 place-items-center rounded-full bg-nexus-surface text-xl font-black">{value}</div>
    </div>
    <p className="mt-2 text-sm" dir="ltr">{label}</p>
  </div>
);

export default async function Performance({ id }: { id: string }) {
  const games = await getHistory(id).catch(() => null);
  if (!games?.length) return <p className="glass rounded-2xl p-5">تاریخچهٔ مسابقات در دسترس نیست.</p>;
  const r = await skillRating(games);
  return (
    <>
      {r && (
        <div className="glass rounded-2xl p-5">
          <h3 className="mb-4 font-bold">Player Skill Rating</h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Ring value={r.score} label="Overall" size={130} />
            {SKILLS.map((s, i) => <Ring key={s} value={r.skills[i]} label={s} size={84} />)}
          </div>
          <p className="mt-4 text-xs leading-6 text-nexus-muted">
            از {r.count} بازی اخیر ({r.cores} Core، {r.count - r.cores} Support). بیشتر شاخص‌ها نسبت به benchmark همان hero سنجیده می‌شوند. نقش از روی last hit حدس زده می‌شود و Survival و وزن‌ها فرمول خود سایت‌اند. این امتیاز MMR نیست.
          </p>
        </div>
      )}
      <Timeline games={games} />
    </>
  );
}
