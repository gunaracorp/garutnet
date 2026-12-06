export function LogoBadge({ size = 44, pulsing = false }: { size?: number; pulsing?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lg-badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0C1A33" />
          <stop offset="0.55" stopColor="#145BC8" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="lg-dot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="512" height="512" rx="118" fill="url(#lg-badge)" />
      <path d="M238,412 L382,246 L516,412 Z" fill="#FFFFFF" opacity="0.4" />
      <path d="M64,412 L238,204 L412,412 Z" fill="#FFFFFF" />
      <circle cx="238" cy="204" r="19" fill="url(#lg-dot)" />
      <path
        d="M206.9,162.4 A52,52 0 0 1 269.1,162.4"
        stroke="#FFFFFF"
        strokeWidth="21"
        strokeLinecap="round"
        className={pulsing ? "arc-pulse-1" : undefined}
      />
      <path
        d="M188.6,136.0 A84,84 0 0 1 287.4,136.0"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="round"
        opacity="0.78"
        className={pulsing ? "arc-pulse-2" : undefined}
      />
      <path
        d="M170.3,109.7 A116,116 0 0 1 305.7,109.7"
        stroke="#FFFFFF"
        strokeWidth="15"
        strokeLinecap="round"
        opacity="0.5"
        className={pulsing ? "arc-pulse-3" : undefined}
      />
    </svg>
  );
}
