interface IllustrationProps {
  className?: string;
}

const RAYS = [-60, -30, 0, 30, 60];

/**
 * Original line illustration of a tall arched chamber window casting
 * light across the floor. Used as a dignified portrait placeholder.
 * Decorative: hidden from assistive technology.
 */
export default function ArchedWindow({ className }: IllustrationProps) {
  const cx = 200;
  const cy = 210;
  const r = 118;

  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <linearGradient id="window-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8A468" stopOpacity="0.14" />
          <stop offset="1" stopColor="#C8A468" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="floor-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8A468" stopOpacity="0.10" />
          <stop offset="1" stopColor="#C8A468" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Light falling on the floor */}
      <polygon points="82,430 318,430 400,520 0,520" fill="url(#floor-light)" />

      {/* Window glass */}
      <path d={`M${cx - r} 430 V${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} V430 Z`} fill="url(#window-glow)" />

      <g stroke="#C8A468" strokeLinejoin="round">
        {/* Outer and inner frames */}
        <path
          d={`M${cx - r - 14} 444 V${cy} A${r + 14} ${r + 14} 0 0 1 ${cx + r + 14} ${cy} V444`}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d={`M${cx - r} 430 V${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} V430 Z`}
          strokeOpacity="0.9"
          strokeWidth="1.25"
        />

        {/* Mullions and transoms */}
        <g strokeOpacity="0.5" strokeWidth="1">
          <line x1={cx} y1={cy - r} x2={cx} y2="430" />
          <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} />
          <line x1={cx - r} y1="284" x2={cx + r} y2="284" />
          <line x1={cx - r} y1="358" x2={cx + r} y2="358" />
          <line x1={cx - r / 2} y1={cy} x2={cx - r / 2} y2="430" />
          <line x1={cx + r / 2} y1={cy} x2={cx + r / 2} y2="430" />
          {RAYS.map((angle) => {
            const rad = ((angle - 90) * Math.PI) / 180;
            return (
              <line
                key={angle}
                x1={cx}
                y1={cy}
                x2={Number((cx + r * Math.cos(rad)).toFixed(2))}
                y2={Number((cy + r * Math.sin(rad)).toFixed(2))}
              />
            );
          })}
          <path d={`M${cx - 40} ${cy} A40 40 0 0 1 ${cx + 40} ${cy}`} />
        </g>

        {/* Sill */}
        <rect x={cx - r - 22} y="444" width={(r + 22) * 2} height="10" strokeOpacity="0.7" strokeWidth="1" />
      </g>

      {/* Floor perspective lines */}
      <g stroke="#FFFFFF" strokeOpacity="0.06">
        <line x1="0" y1="470" x2="400" y2="470" />
        <line x1="0" y1="494" x2="400" y2="494" />
        <line x1="200" y1="454" x2="200" y2="520" />
        <line x1="120" y1="454" x2="60" y2="520" />
        <line x1="280" y1="454" x2="340" y2="520" />
      </g>
    </svg>
  );
}
