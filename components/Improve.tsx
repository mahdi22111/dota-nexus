import ItemAdvice from "@/components/ItemAdvice";
import type { MatchPlayer } from "@/lib/data/lookup";

const METRICS: Record<string, [string, string]> = {
  gold_per_min: ["GPM", "مسیر farm را از قبل بچینید و بین waveها campهای نزدیک را بزنید."],
  xp_per_min: ["XPM", "کمتر بیکار بمانید: کنار wave باشید و wisdom rune را از دست ندهید."],
  last_hits_per_min: ["Last hits", "در demo mode ده دقیقهٔ اول last hit را تمرین کنید."],
  kills_per_min: ["Kills", "با تیم و بعد از آماده شدن آیتم اصلی، دنبال درگیری بروید."],
  hero_damage_per_min: ["Hero damage", "در teamfight جایگاهی بگیرید که بتوانید مدت بیشتری ضربه بزنید."],
  hero_healing_per_min: ["Healing", "اگر hero شما heal دارد، spellها را برای هم‌تیمی در خطر نگه دارید."],
  tower_damage: ["Tower damage", "بعد از برد درگیری، سراغ tower بروید."],
};

type Props = { player: MatchPlayer; hero: string; img?: string; duration: number; enemies: string[] };

export default function Improve({ player, hero, img, duration, enemies }: Props) {
  const scores = Object.entries(METRICS)
    .map(([key, [label, tip]]) => ({ label, tip, pct: player.benchmarks?.[key]?.pct }))
    .filter((s): s is { label: string; tip: string; pct: number } => typeof s.pct === "number")
    // healing صفر برای اکثر heroها ضعف نیست
    .filter((s) => s.label !== "Healing" || player.hero_healing > 0)
    .sort((a, b) => a.pct - b.pct);
  const weak = scores.filter((s) => s.pct < 0.4).slice(0, 3);
  const per10 = player.deaths / Math.max(duration / 600, 1);

  return (
    <details className="glass rounded-xl p-4">
      <summary className="cursor-pointer font-bold">
        <img src={img} alt="" width={64} height={36} className="me-3 inline-block rounded-md align-middle" />
        <span dir="ltr">{hero}</span> <span className="text-sm font-normal text-nexus-muted">{player.personaname ?? "Anonymous"}</span>
      </summary>
      <div className="mt-4 space-y-3 text-sm">
        {scores.map((s) => (
          <div key={s.label}>
            <div className="flex justify-between" dir="ltr"><span>{s.label}</span><span>{Math.round(s.pct * 100)}%</span></div>
            <div className="h-1.5 rounded-full bg-nexus-border" dir="ltr">
              <div className={`h-full rounded-full ${s.pct < 0.4 ? "bg-nexus-red" : "bg-nexus-blue"}`} style={{ width: `${s.pct * 100}%` }} />
            </div>
          </div>
        ))}
        {!scores.length && <p>benchmark این بازیکن در دسترس نیست.</p>}
        <ul className="list-disc space-y-1 pe-5 ps-5">
          {weak.map((s) => <li key={s.label}><b>{s.label}:</b> {s.tip}</li>)}
          {per10 > 2.5 && <li><b>Deaths:</b> زیاد مرده‌اید. قبل از جلو رفتن، minimap و جای حریف‌ها را چک کنید.</li>}
        </ul>
        <ItemAdvice player={player} enemies={enemies} />
      </div>
    </details>
  );
}
