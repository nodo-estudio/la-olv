/**
 * Ilustración de los instrumentos de la banda (guitarra criolla,
 * bandoneón, flauta traversa y palillos) con la paleta del logo:
 * negro, dorado y madera.
 */
export function Ilustracion({ className = "" }: { className?: string }) {
  const oro = "url(#il-oro)";
  const botones: [number, number][] = [];
  for (let fila = 0; fila < 5; fila++) {
    const n = [3, 4, 5, 4, 3][fila];
    for (let i = 0; i < n; i++) {
      botones.push([25 + (i - (n - 1) / 2) * 17, -34 + fila * 17]);
    }
  }

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ilustración de guitarra criolla, bandoneón, flauta traversa y palillos"
      className={className}
    >
      <defs>
        <linearGradient id="il-oro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8833a" />
          <stop offset="0.45" stopColor="#ecd48a" />
          <stop offset="1" stopColor="#b8913f" />
        </linearGradient>
        <linearGradient id="il-madera" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c47a3a" />
          <stop offset="0.5" stopColor="#a0561f" />
          <stop offset="1" stopColor="#6a3412" />
        </linearGradient>
        <linearGradient id="il-flauta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e3a6" />
          <stop offset="0.5" stopColor="#c9a54e" />
          <stop offset="1" stopColor="#8a6a2c" />
        </linearGradient>
        <radialGradient id="il-fondo" cx="0.55" cy="0.4" r="0.75">
          <stop offset="0" stopColor="#3a2414" />
          <stop offset="0.6" stopColor="#16120e" />
          <stop offset="1" stopColor="#0b0907" />
        </radialGradient>
        <pattern id="il-vetas" width="200" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <path d="M0 3 Q50 1 100 3 T200 3" stroke="#5a2a0e" strokeWidth="0.8" fill="none" opacity="0.5" />
        </pattern>
        <symbol id="il-brillo" viewBox="-10 -10 20 20">
          <path d="M0-10 L2-2 10 0 2 2 0 10-2 2-10 0-2-2Z" fill="#ecd48a" />
        </symbol>
      </defs>

      <rect width="400" height="500" fill="url(#il-fondo)" />

      {/* sol / rosetón de fondo */}
      <g fill="none" stroke={oro} opacity="0.35">
        <circle cx="215" cy="215" r="150" strokeWidth="1" />
        <circle cx="215" cy="215" r="128" strokeWidth="0.6" strokeDasharray="2 6" />
        <circle cx="215" cy="215" r="104" strokeWidth="1" />
      </g>

      {/* bandoneón */}
      <g transform="translate(296 404) rotate(-6) scale(1.02)">
        {/* fuelle */}
        <path d="M-118 -46 H-28 V46 H-118 Z" fill="#1d1712" />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <rect x={-116 + i * 10} y="-46" width="5" height="92" fill="#2a2018" />
            <line x1={-111 + i * 10} y1="-46" x2={-111 + i * 10} y2="46" stroke={oro} strokeWidth="0.8" opacity="0.7" />
          </g>
        ))}
        <path d="M-118 -46 H-28 M-118 46 H-28" stroke={oro} strokeWidth="1.5" />
        {/* tapa */}
        <path
          d="M-14 -62 H64 L84 -42 V42 L64 62 H-14 L-34 42 V-42 Z"
          fill="#0f0c09"
          stroke={oro}
          strokeWidth="2.5"
        />
        <path
          d="M-8 -52 H58 L74 -36 V36 L58 52 H-8 L-24 36 V-36 Z"
          fill="none"
          stroke={oro}
          strokeWidth="0.8"
          opacity="0.6"
        />
        {/* incrustaciones de nácar */}
        <g fill="#f3ead8" opacity="0.5">
          <circle cx="-16" cy="-40" r="2" />
          <circle cx="66" cy="-40" r="2" />
          <circle cx="-16" cy="40" r="2" />
          <circle cx="66" cy="40" r="2" />
        </g>
        {botones.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="5.6" fill={oro} />
            <circle cx={x} cy={y} r="3.6" fill="#f3ead8" />
          </g>
        ))}
      </g>

      {/* guitarra criolla */}
      <g transform="translate(146 326) rotate(22) scale(0.92)">
        {/* mástil y clavijero */}
        <rect x="-10" y="-262" width="20" height="190" fill="#24170e" stroke={oro} strokeWidth="1.5" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="-10" x2="10" y1={-252 + i * 15} y2={-252 + i * 15} stroke={oro} strokeWidth="1" opacity="0.8" />
        ))}
        <path d="M-12 -262 L-14 -312 Q0 -320 14 -312 L12 -262 Z" fill="#24170e" stroke={oro} strokeWidth="1.5" />
        {[-302, -290, -278].map((y) => (
          <g key={y} fill={oro}>
            <circle cx="-19" cy={y} r="3.5" />
            <circle cx="19" cy={y} r="3.5" />
          </g>
        ))}
        {/* caja */}
        <path
          d="M0 -80 C35 -80 56 -60 56 -36 C56 -16 42 -6 42 10 C42 26 74 36 74 72 C74 112 42 138 0 138 C-42 138 -74 112 -74 72 C-74 36 -42 26 -42 10 C-42 -6 -56 -16 -56 -36 C-56 -60 -35 -80 0 -80 Z"
          fill="url(#il-madera)"
          stroke={oro}
          strokeWidth="3"
        />
        <path
          d="M0 -80 C35 -80 56 -60 56 -36 C56 -16 42 -6 42 10 C42 26 74 36 74 72 C74 112 42 138 0 138 C-42 138 -74 112 -74 72 C-74 36 -42 26 -42 10 C-42 -6 -56 -16 -56 -36 C-56 -60 -35 -80 0 -80 Z"
          fill="url(#il-vetas)"
        />
        {/* boca con roseta */}
        <circle cx="0" cy="-14" r="25" fill="none" stroke={oro} strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="-14" r="21" fill="none" stroke={oro} strokeWidth="2" />
        <circle cx="0" cy="-14" r="17" fill="#0b0907" />
        {/* puente */}
        <rect x="-24" y="80" width="48" height="10" rx="2" fill="#24170e" stroke={oro} strokeWidth="1.2" />
        {/* cuerdas */}
        {[-6, -3.6, -1.2, 1.2, 3.6, 6].map((x) => (
          <line key={x} x1={x} y1="84" x2={x} y2="-262" stroke="#f3ead8" strokeWidth="0.6" opacity="0.85" />
        ))}
      </g>

      {/* palillos */}
      <g strokeLinecap="round">
        <line x1="244" y1="262" x2="352" y2="128" stroke="#d9a35a" strokeWidth="7" />
        <ellipse cx="355" cy="124" rx="7" ry="4.5" transform="rotate(-51 355 124)" fill="#ecd48a" />
        <line x1="266" y1="276" x2="372" y2="154" stroke="#d9a35a" strokeWidth="7" />
        <ellipse cx="375" cy="150" rx="7" ry="4.5" transform="rotate(-49 375 150)" fill="#ecd48a" />
      </g>

      {/* flauta traversa */}
      <g transform="translate(36 150) rotate(36)">
        <rect x="0" y="-6" width="445" height="12" rx="6" fill="url(#il-flauta)" />
        <ellipse cx="34" cy="0" rx="9" ry="4" fill="#0b0907" stroke="#f6e3a6" strokeWidth="1.5" />
        {[96, 100, 360, 364].map((x) => (
          <rect key={x} x={x} y="-7" width="2" height="14" fill="#8a6a2c" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <circle cx={140 + i * 24} cy="-1" r="7" fill="#f6e3a6" stroke="#8a6a2c" strokeWidth="1.2" />
            <circle cx={140 + i * 24} cy="-1" r="2.4" fill="#8a6a2c" />
          </g>
        ))}
        <line x1="128" y1="-7" x2="360" y2="-7" stroke="#f6e3a6" strokeWidth="1.2" />
      </g>

      {/* brillos, como las luces del logo */}
      <use href="#il-brillo" x="300" y="62" width="18" height="18" />
      <use href="#il-brillo" x="96" y="96" width="12" height="12" />
      <use href="#il-brillo" x="40" y="270" width="16" height="16" />
      <use href="#il-brillo" x="368" y="290" width="10" height="10" />
    </svg>
  );
}
