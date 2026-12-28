export const fmt = (n: number) => n.toLocaleString("fa-IR");

export const pct = (n: number) =>
  `${n.toLocaleString("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}٪`;
