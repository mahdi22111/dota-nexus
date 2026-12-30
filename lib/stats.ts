/** بازهٔ اطمینان ۹۵٪ ویلسون برای نرخ برد. winPct و خروجی‌ها بر حسب درصدند. */
export function wilson(winPct: number, n: number) {
  if (n <= 0) return { low: 0, high: 0 };
  const p = winPct / 100, z = 1.96, d = 1 + (z * z) / n;
  const mid = (p + (z * z) / (2 * n)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return { low: (mid - half) * 100, high: (mid + half) * 100 };
}
