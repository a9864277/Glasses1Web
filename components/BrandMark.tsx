export function BrandMark({ className = "", size = 64 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-label="真善美眼鏡 logo"
      role="img"
    >
      <defs>
        <filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </defs>
      <circle
        cx="100"
        cy="100"
        r="82"
        fill="none"
        stroke="#8A9686"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="440 80"
        opacity="0.85"
        filter="url(#ink)"
      />
      {/* glasses */}
      <g transform="translate(100 100)">
        <circle cx="-18" cy="0" r="16" fill="#E8A94A" stroke="#3E2C1C" strokeWidth="3" />
        <circle cx="18" cy="0" r="16" fill="#E8A94A" stroke="#3E2C1C" strokeWidth="3" />
        <path d="M-2 -2 L2 -2" stroke="#3E2C1C" strokeWidth="3" strokeLinecap="round" />
        <path d="M-34 -2 L-40 -6" stroke="#3E2C1C" strokeWidth="3" strokeLinecap="round" />
        <path d="M34 -2 L40 -6" stroke="#3E2C1C" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
