export const fmt = (n: number) => n.toLocaleString("fa-IR");

export const pct = (n: number) =>
  `${n.toLocaleString("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}٪`;

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("fa-IR", { timeZone: "Asia/Tehran", dateStyle: "short", timeStyle: "short" });
