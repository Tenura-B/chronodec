"use client";

import React, { useEffect, useRef } from "react";
import { EightPointStar } from "@/components/ui/eight-point-star";

export interface PartnerLogo {
  name: string;
  mark: React.ReactNode;
}

const ICON = "w-6 h-6 sm:w-7 sm:h-7";

/** Our clients. Icons are generic industry marks; swap in real logos when available. */
const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "Singhe Super",
    mark: (
      // shopping cart
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true">
        <path d="M3 4h2l2.2 10.5h10.6L20 7H6.3" />
        <circle cx="9" cy="19" r="1.4" />
        <circle cx="17" cy="19" r="1.4" />
      </svg>
    ),
  },
  {
    name: "Samsons Distributing Agency",
    mark: (
      // delivery truck
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true">
        <path d="M2 6h11v10H2zM13 10h4.5L21 13.5V16h-8" />
        <circle cx="6" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    ),
  },
  {
    name: "Swiss Residence",
    mark: (
      // building
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true">
        <path d="M5 21V4h14v17M3 21h18M9 8h1M14 8h1M9 12h1M14 12h1M10.5 21v-4h3v4" />
      </svg>
    ),
  },
  {
    name: "Jewellery.lk",
    mark: (
      // gem
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true">
        <path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9.5 4L8 9l4 11 4-11-1.5-5" />
      </svg>
    ),
  },
  {
    name: "Gurulupotha Rice Mill",
    mark: (
      // grain stalk
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true">
        <path d="M12 22V9M12 9c0-3 2-5 2-5s2 2.5-2 5zM12 9c0-3-2-5-2-5s-2 2.5 2 5zM12 14c2-2.5 5-2.5 5-2.5s-1 3.5-5 2.5zM12 14c-2-2.5-5-2.5-5-2.5s1 3.5 5 2.5zM12 19c2-2.5 5-2.5 5-2.5s-1 3.5-5 2.5zM12 19c-2-2.5-5-2.5-5-2.5s1 3.5 5 2.5z" />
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
  /** Text beside the star; defaults to the "10+ solutions" line. */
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
                WE&apos;VE DELIVERED 10+ DIGITAL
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
