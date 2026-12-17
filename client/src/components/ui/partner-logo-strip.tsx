"use client";

import React, { useEffect, useRef } from "react";
import { EightPointStar } from "@/components/ui/eight-point-star";

export interface PartnerLogo {
  name: string;
  mark: React.ReactNode;
}

const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "Aether",
    mark: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <path d="M12 2L3 20h4.2l4.8-9.8L16.8 20H21L12 2zm0 11.2L9.4 18h5.2L12 13.2z" />
      </svg>
    ),
  },
  {
    name: "Vertex",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l8 13L20 6M8.5 6L12 12l3.5-6" />
      </svg>
    ),
  },
  {
    name: "Quantix",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path strokeLinecap="round" d="M15.8 15.8L20 20" />
      </svg>
    ),
  },
  {
    name: "NovaCloud",
    mark: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fillOpacity="0.18" />
        <circle cx="12" cy="12" r="4.5" />
      </svg>
    ),
  },
  {
    name: "Lumen",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path strokeLinecap="round" d="M9 12h6M12 9v6" />
      </svg>
    ),
  },
  {
    name: "Stratos",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <path strokeLinecap="round" d="M4 8h16M7 12h10M4 16h16" />
      </svg>
    ),
  },
];

export type LogoStripTheme = "light" | "dark";

const THEME = {
  light: {
    border: "border-zinc-200/85",
    star: "text-zinc-900",
    text: "text-zinc-700",
    logo: "text-zinc-800/80 hover:text-zinc-950",
    fadeFrom: "from-white via-white/85",
    fadeTo: "to-transparent",
  },
  dark: {
    border: "border-white/10",
    star: "text-white",
    text: "text-white/70",
    logo: "text-white/60 hover:text-white",
    fadeFrom: "from-[#020304] via-[#020304]/85",
    fadeTo: "to-transparent",
  },
} as const;

function LogoTrack({ theme, items, ariaHidden = false }: { theme: LogoStripTheme; items: PartnerLogo[]; ariaHidden?: boolean }) {
  const logos = [...items, ...items];

  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20"
    >
      {logos.map((logo, idx) => (
        <div
          key={`${logo.name}-${idx}`}
          className={`flex items-center gap-3 transition-colors select-none ${THEME[theme].logo}`}
        >
          {logo.mark}
          <span className="text-base sm:text-lg lg:text-xl font-semibold tracking-tight whitespace-nowrap">
            {logo.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function PartnerLogoMarquee({
  theme,
  items,
  speedPxPerSec = 55,
  fades = true,
}: {
  theme: LogoStripTheme;
  items: PartnerLogo[];
  speedPxPerSec?: number;
  fades?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frameId = 0;
    let offset = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offset = (offset + speedPxPerSec * dt) % halfWidth;
          track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [speedPxPerSec]);

  const t = THEME[theme];

  return (
    <div
      className="relative flex-1 min-w-0 overflow-hidden"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      {fades && (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r ${t.fadeFrom} ${t.fadeTo}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l ${t.fadeFrom} ${t.fadeTo}`}
          />
        </>
      )}

      <div ref={trackRef} className="flex w-max will-change-transform">
        <LogoTrack theme={theme} items={items} />
        <LogoTrack theme={theme} items={items} ariaHidden />
      </div>
    </div>
  );
}

/** Star + milestone text on the left, infinite logo carousel on the right. */
export default function PartnerLogoStrip({
  theme = "light",
  items = PARTNER_LOGOS,
  caption,
  fades = true,
}: {
  theme?: LogoStripTheme;
  /** Items to scroll; defaults to the partner logos. */
  items?: PartnerLogo[];
  /** Text beside the star; defaults to the "100+ solutions" line. */
  caption?: React.ReactNode;
  /** Solid-colour edge fades; turn off over gradient backgrounds. */
  fades?: boolean;
}) {
  const t = THEME[theme];

  return (
    <div className={`w-full border-b ${t.border}`}>
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 py-5 sm:py-6 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
        <div className="flex items-center gap-4 shrink-0 md:pr-4">
          <EightPointStar className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 ${t.star}`} />
          <p
            className={`text-xs sm:text-[13px] lg:text-sm font-medium tracking-[0.05em] uppercase leading-[1.4] max-w-[290px] sm:max-w-[330px] ${t.text}`}
          >
            {caption ?? (
              <>
                WE&apos;VE DELIVERED 100+ DIGITAL
                <br />
                AND SOFTWARE SOLUTIONS.
              </>
            )}
          </p>
        </div>

        <PartnerLogoMarquee theme={theme} items={items} speedPxPerSec={55} fades={fades} />
      </div>
    </div>
  );
}
