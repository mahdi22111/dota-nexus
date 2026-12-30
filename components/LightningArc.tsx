export default function LightningArc({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" aria-hidden className={`pointer-events-none ${className}`}>
      <defs>
        <linearGradient id="bolt-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e5484d" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff7a7d" />
          <stop offset="1" stopColor="#e8b85c" />
        </linearGradient>
        <filter id="bolt-glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M0 80 L42 60 L58 84 L102 40 L120 66 L168 28 L186 58 L232 34 L250 70 L320 46"
        stroke="url(#bolt-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
        filter="url(#bolt-glow)"
        className="bolt-path"
      />
    </svg>
  );
}
