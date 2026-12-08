interface IllustrationProps {
  className?: string;
}

const COLUMN_CENTRES = [96, 154, 212, 270, 328, 386];

/**
 * Original line illustration of a classical colonnade and pediment,
 * a restrained reference to courts and legal institutions.
 * Decorative: hidden from assistive technology.
 */
export default function ArchitecturalFacade({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 600"
      fill="none"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={className}
    >
      <defs>
        <linearGradient id="facade-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8A468" stopOpacity="0.16" />
          <stop offset="1" stopColor="#C8A468" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Fine grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="600" />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 60} x2="480" y2={i * 60} />
        ))}
      </g>

      {/* Soft light behind the pediment */}
      <circle cx="240" cy="168" r="150" fill="url(#facade-light)" />
      <circle cx="240" cy="168" r="150" stroke="#C8A468" strokeOpacity="0.22" />
      <circle cx="240" cy="168" r="118" stroke="#C8A468" strokeOpacity="0.12" />

      <g stroke="#C8A468" strokeWidth="1.25" strokeLinejoin="round">
        {/* Pediment */}
        <polygon points="56,206 240,108 424,206" strokeOpacity="0.95" />
        <polygon points="92,197 240,124 388,197" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="240" cy="170" r="11" strokeOpacity="0.7" strokeWidth="1" />

        {/* Entablature */}
        <rect x="56" y="206" width="368" height="18" strokeOpacity="0.95" />
        <rect x="66" y="224" width="348" height="12" strokeOpacity="0.7" />
        <line x1="66" y1="215" x2="414" y2="215" strokeOpacity="0.3" strokeWidth="1" />

        {/* Columns */}
        {COLUMN_CENTRES.map((cx) => (
          <g key={cx}>
            <rect x={cx - 20} y="236" width="40" height="9" strokeOpacity="0.9" />
            <rect x={cx - 14} y="245" width="28" height="228" strokeOpacity="0.85" />
            <g strokeOpacity="0.32" strokeWidth="1">
              <line x1={cx - 7} y1="251" x2={cx - 7} y2="467" />
              <line x1={cx} y1="251" x2={cx} y2="467" />
              <line x1={cx + 7} y1="251" x2={cx + 7} y2="467" />
            </g>
            <rect x={cx - 20} y="473" width="40" height="9" strokeOpacity="0.9" />
          </g>
        ))}

        {/* Steps */}
        <rect x="46" y="482" width="388" height="14" strokeOpacity="0.85" />
        <rect x="32" y="496" width="416" height="14" strokeOpacity="0.65" />
        <rect x="18" y="510" width="444" height="14" strokeOpacity="0.45" />
      </g>

      {/* Ground line */}
      <line x1="0" y1="524" x2="480" y2="524" stroke="#C8A468" strokeOpacity="0.35" />
    </svg>
  );
}
