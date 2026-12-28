export default function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb orb-ember" />
      <div className="orb orb-violet" />
      <div className="orb orb-cyan" />
      <div className="grid-overlay" />
      <div className="noise" />
    </div>
  );
}
