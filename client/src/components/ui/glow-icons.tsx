import React from "react";

/** Glowing teal line icons used in the dark card grids. Wrap them in a box with `style={{ filter: GLOW }}`. */
export const GLOW = "drop-shadow(0 0 6px rgba(56,217,208,0.85)) drop-shadow(0 0 18px rgba(34,229,212,0.45))";

export function OrbitIcon() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#38d9d0" strokeWidth="5" strokeLinecap="round" className="w-full h-full">
      <ellipse cx="50" cy="50" rx="44" ry="17" />
      <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)" />
      <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(-60 50 50)" />
      <circle cx="50" cy="50" r="8" fill="#38d9d0" stroke="none" />
    </svg>
  );
}

export function ChipIcon() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#38d9d0" strokeWidth="4" strokeLinejoin="round" className="w-full h-full">
      <rect x="24" y="24" width="52" height="52" rx="8" />
      <rect x="38" y="38" width="24" height="24" rx="3" />
      <path d="M36 24V10M50 24V10M64 24V10M36 90V76M50 90V76M64 90V76M24 36H10M24 50H10M24 64H10M90 36H76M90 50H76M90 64H76" strokeLinecap="round" />
    </svg>
  );
}

export function StripedSphereIcon() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <clipPath id="glow-sphere">
          <circle cx="50" cy="50" r="42" />
        </clipPath>
      </defs>
      <g clipPath="url(#glow-sphere)" stroke="#38d9d0" strokeWidth="5" fill="none">
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M0 ${8 + i * 9.5} Q50 ${i * 9.5 - 6} 100 ${8 + i * 9.5}`} />
        ))}
      </g>
    </svg>
  );
}

export function PrismIcon() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#38d9d0" strokeWidth="2" strokeLinejoin="round" className="w-full h-full">
      <path d="M38 6 12 56l58 38 22-48z" fill="rgba(26,130,128,0.25)" />
      <path d="M38 6 52 62 12 56M52 62l40-16M52 62l18 32M38 6l54 40" />
    </svg>
  );
}

export function LayersIcon() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#38d9d0" strokeWidth="4" strokeLinejoin="round" className="w-full h-full">
      <path d="M50 12 90 32 50 52 10 32z" fill="rgba(26,130,128,0.25)" />
      <path d="M10 50l40 20 40-20M10 68l40 20 40-20" strokeLinecap="round" />
    </svg>
  );
}

export function CursorGridIcon() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#38d9d0" strokeWidth="4" strokeLinejoin="round" className="w-full h-full">
      <rect x="8" y="10" width="62" height="48" rx="6" />
      <path d="M8 24h62M18 17h.01M26 17h.01" strokeLinecap="round" />
      <path d="M58 46l30 12-13 4-4 13z" fill="rgba(26,130,128,0.35)" />
    </svg>
  );
}
