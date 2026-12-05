"use client";

import React, { useEffect, useRef } from "react";

// Words after the marker use the teal accent once revealed.
const QUOTE: { text: string; accent?: boolean }[] = [
  { text: "Great software isn't just shipped, it's crafted. We turn ambitious ideas into" },
  { text: "intelligent digital products that help brands scale and lead.", accent: true },
];

const WORDS = QUOTE.flatMap((part) =>
  part.text.split(" ").map((w) => ({ w, accent: !!part.accent })),
);

const BASE: [number, number, number] = [212, 212, 216]; // zinc-300
const DARK: [number, number, number] = [9, 9, 11]; // zinc-950
const TEAL: [number, number, number] = [26, 130, 128]; // #1a8280

function mix(a: [number, number, number], b: [number, number, number], t: number) {
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
}

/** Large editorial quote whose words fill in as the section scrolls into view. */
export default function ServicesStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section top is at 85% of the viewport, 1 when its bottom hits 55%.
      const start = vh * 0.85;
      const end = vh * 0.55;
      const raw = (start - rect.top) / (start - end + rect.height);
      const p = reduce ? 1 : Math.min(1, Math.max(0, raw));
      const n = WORDS.length;
      WORDS.forEach((word, i) => {
        const el = wordRefs.current[i];
        if (!el) return;
        const t = Math.min(1, Math.max(0, p * (n + 2) - i));
        el.style.color = mix(BASE, word.accent ? TEAL : DARK, t);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white text-zinc-950 overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <blockquote className="relative">
          <p className="relative max-w-[1100px] text-[1.9rem] sm:text-[2.7rem] lg:text-[3.4rem] xl:text-[3.9rem] font-normal tracking-[-0.03em] leading-[1.14]">
            {WORDS.map((word, i) => (
              <React.Fragment key={i}>
                <span
                  ref={(el) => {
                    wordRefs.current[i] = el;
                  }}
                  style={{ color: mix(BASE, BASE, 0) }}
                >
                  {word.w}
                </span>{" "}
              </React.Fragment>
            ))}
          </p>

          <footer className="relative mt-8 sm:mt-12 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span aria-hidden="true" className="w-10 h-[2px] bg-[#1a8280]" />
            <cite className="not-italic text-sm text-zinc-500">
              <span className="block sm:inline font-medium text-zinc-900">The Chronodeck Team</span>
              <span className="hidden sm:inline mx-2 text-zinc-300">/</span>
              <span className="block sm:inline">Design, engineering &amp; growth</span>
            </cite>
          </footer>
          {/* Large outlined quotation mark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 260"
            fill="none"
            stroke="#1a8280"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="pointer-events-none block ml-auto mt-8 w-[72px] sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 sm:w-[150px] lg:w-[220px] xl:w-[260px] opacity-90"
          >
            <path
              vectorEffect="non-scaling-stroke"
              d="M2 258 V100 C2 48 40 12 112 2 L122 72 C84 86 68 106 68 140 H122 V258 Z"
            />
            <path
              vectorEffect="non-scaling-stroke"
              d="M182 258 V100 C182 48 220 12 292 2 L302 72 C264 86 248 106 248 140 H302 V258 Z"
            />
          </svg>
        </blockquote>
      </div>
    </section>
  );
}
