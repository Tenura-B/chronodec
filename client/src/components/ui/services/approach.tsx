"use client";

import React, { useEffect, useRef, useState } from "react";
import { CONTAINER } from "./services-shared";

const WEEKS = 12;

const PHASES = [
  {
    title: "Discover",
    weeks: "Weeks 1–3",
    start: 0,
    span: 3,
    color: "#e3f4f2",
    summary: "We learn your business, your users and your goals, and agree exactly what we're building.",
    activities: ["Kick-off call with your team", "Review of your current systems", "User and competitor research", "Scope and priorities agreed"],
    deliverables: ["A written project scope", "Fixed timeline and quote", "Success metrics"],
  },
  {
    title: "Design",
    weeks: "Weeks 3–5",
    start: 2,
    span: 3,
    color: "#d3eeea",
    summary: "Wireframes first, then polished screens and a clickable prototype you can try before any code.",
    activities: ["User flows and wireframes", "Visual design in your brand", "Clickable prototype", "Feedback rounds"],
    deliverables: ["Approved designs", "Interactive prototype", "Design system"],
  },
  {
    title: "Build",
    weeks: "Weeks 5–10",
    start: 4,
    span: 6,
    color: "#bfe6e1",
    summary: "We develop in short sprints and show you working software every week, so there are no surprises.",
    activities: ["Weekly sprints and demos", "Frontend and backend development", "Integrations and testing", "Content and SEO setup"],
    deliverables: ["A staging link to try", "Weekly progress updates", "Tested, production-ready build"],
  },
  {
    title: "Launch & grow",
    weeks: "Weeks 10–12",
    start: 9,
    span: 3,
    color: "#e3f4f2",
    summary: "We go live, watch the numbers, fix what matters and keep improving with you.",
    activities: ["Launch and monitoring", "Analytics and tracking", "Training for your team", "Ongoing improvements"],
    deliverables: ["Live product", "Handover documents", "Support plan"],
  },
];

export default function Approach() {
  const [active, setActive] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  // Move the "Now" marker left → right as the timeline scrolls through the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = timelineRef.current;
      const marker = markerRef.current;
      if (!el || !marker) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the timeline enters at the bottom, 1 when it reaches the upper third.
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.67 + rect.height * 0.5)));
      marker.style.left = `${3 + progress * 94}%`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const phase = PHASES[active];
  const cols = { gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` };

  return (
    <section className="w-full bg-white text-zinc-950 py-14 sm:py-20 lg:py-24">
      <div className={CONTAINER}>
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-zinc-900">
              <span className="w-1.5 h-1.5 bg-[#1a8280]" />
              Approach
            </p>
            <h2 className="mt-4 text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] font-medium tracking-[-0.035em] leading-[1.02]">
              From first call to <span className="text-[#1a8280]">live product</span>
            </h2>
          </div>
          <p className="max-w-[460px] text-sm sm:text-[15px] leading-[1.6] text-zinc-500">
            A typical 12-week project. Smaller jobs move faster, bigger ones
            take longer, but every project follows the same four steps, and
            each one ends with a check-in you sign off.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-12 sm:mt-14 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto">
          <div className="min-w-[960px]">
            <div className="grid text-[11px] sm:text-xs text-zinc-500 pb-3" style={cols}>
              {Array.from({ length: WEEKS }, (_, i) => (
                <span key={i} className="pl-2.5">W{i + 1}</span>
              ))}
            </div>

            <div ref={timelineRef} className="relative border border-zinc-200">
              {/* Week grid lines */}
              <div aria-hidden="true" className="absolute inset-0 grid" style={cols}>
                {Array.from({ length: WEEKS }, (_, i) => (
                  <span key={i} className={i > 0 ? "border-l border-zinc-200" : ""} />
                ))}
              </div>

              {/* Bars */}
              <div className="relative px-1.5 py-5 pb-14 space-y-2.5">
                {PHASES.map((p, i) => (
                  <div key={p.title} className="grid" style={cols}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={active === i}
                      className={`rounded-xl px-4 sm:px-5 py-4 sm:py-5 flex items-center justify-between gap-3 text-left transition-all ${
                        active === i ? "ring-2 ring-inset ring-[#1a8280]" : "hover:brightness-[0.97]"
                      }`}
                      style={{ gridColumn: `${p.start + 1} / span ${p.span}`, backgroundColor: p.color }}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${active === i ? "bg-[#1a8280]" : "bg-[#02272c]/25"}`} />
                        <span className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[#02272c] truncate">{p.title}</span>
                      </span>
                      <span className="text-xs sm:text-[13px] text-[#02272c]/60 shrink-0">{p.weeks}</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Now marker */}
              <div
                ref={markerRef}
                aria-hidden="true"
                className="absolute top-0 bottom-0 flex flex-col items-center -translate-x-1/2 pointer-events-none transition-[left] duration-150 ease-out"
                style={{ left: "3%" }}
              >
                <span className="flex-1 w-[2px] bg-[#020304]" />
                <span className="mb-3 px-2.5 py-1 rounded-full bg-[#020304] text-[11px] font-medium text-[#38d9d0]">Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Active phase detail */}
        <div className="mt-10 sm:mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-10">
          <div>
            <h3 className="text-[1.9rem] sm:text-[2.6rem] font-medium tracking-[-0.035em] leading-[1.05]">{phase.title}</h3>
            <p className="mt-4 max-w-[420px] text-sm sm:text-[15px] leading-[1.6] text-zinc-500">{phase.summary}</p>
          </div>

          {[
            { label: "Key activities", items: phase.activities },
            { label: "Deliverables", items: phase.deliverables },
          ].map((col) => (
            <div key={col.label}>
              <p className="text-[13px] text-zinc-500">{col.label}</p>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm sm:text-[15px] text-zinc-900">
                    <span className="text-[#1a8280]">–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
