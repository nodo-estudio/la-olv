/** Ilustración de cerros y sol, a modo de imagen de portada. */
export function Paisaje({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <defs>
        <radialGradient id="sol" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f2c27a" />
          <stop offset="60%" stopColor="#d0913a" />
          <stop offset="100%" stopColor="#d0913a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="820" cy="250" r="230" fill="url(#sol)" opacity="0.55" />
      <circle cx="820" cy="250" r="120" fill="#e3a54e" />
      {/* líneas del sol, al estilo de un tejido */}
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x="690" y={196 + i * 18} width="260" height="5" fill="#17110c" opacity="0.18" />
      ))}
      <path d="M0 420 L140 300 L240 360 L380 220 L520 360 L640 300 L780 400 L920 280 L1060 380 L1200 320 V600 H0Z" fill="#7a4a2b" />
      <path d="M0 470 L120 400 L260 450 L400 360 L560 460 L700 400 L860 470 L1000 390 L1200 460 V600 H0Z" fill="#a32f3f" />
      <path d="M0 530 L180 470 L340 520 L520 460 L700 530 L880 480 L1040 530 L1200 500 V600 H0Z" fill="#2a1d14" />
      <path d="M0 570 L240 540 L520 575 L820 545 L1200 575 V600 H0Z" fill="#17110c" />
    </svg>
  );
}
