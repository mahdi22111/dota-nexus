export default function LookupForm({ label, value }: { label: string; value: string }) {
  return (
    <form method="get" className="flex flex-wrap gap-3">
      <input name="id" defaultValue={value} inputMode="numeric" required pattern="[0-9]+" aria-label={label}
        placeholder={label} dir="ltr" className="glass w-72 rounded-xl px-4 py-2.5 outline-none" />
      <button className="cta rounded-xl px-6 py-2.5 font-bold text-white">بررسی</button>
    </form>
  );
}
