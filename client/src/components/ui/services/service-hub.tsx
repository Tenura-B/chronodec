import React from "react";
import Link from "next/link";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import { SERVICE_ICON_PATHS } from "@/lib/services";
import { CONTAINER } from "./services-shared";

const ROWS = 4;

function HubCard({ service }: { service: (typeof SERVICE_PAGES)[number] }) {
  return (
    <Link
      href={servicePath(service.slug)}
      className="group relative overflow-hidden rounded-[22px] border border-[#02272c]/40 p-5 sm:p-6 flex flex-col justify-center shadow-[0_18px_40px_-24px_rgba(2,39,44,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-22px_rgba(2,39,44,0.7)]"
      style={{ backgroundImage: "linear-gradient(145deg, #07363a 0%, #04262a 55%, #031b1f 100%)" }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-6 w-40 h-24 rounded-full bg-[#1a8280]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#1a8280]/45"
      />
      <div className="relative flex items-start gap-4">
        <span className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-white/[0.07] border border-white/10 text-[#38d9d0] flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
            <path d={SERVICE_ICON_PATHS[service.icon]} />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-white">{service.label}</h2>
          <p className="mt-1.5 text-[13px] leading-[1.55] text-white/65">{service.description}</p>
        </div>
        <span aria-hidden="true" className="shrink-0 mt-0.5 text-white/35 transition-all group-hover:text-[#38d9d0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

/** Rounded elbow connectors from each card row to the centre logo. */
function Connectors({ side }: { side: "left" | "right" }) {
  const paths = Array.from({ length: ROWS }, (_, i) => {
    const y = ((i + 0.5) / ROWS) * 100;
    const r = 3;
    const dir = y < 50 ? 1 : -1;
    return `M0 ${y} H${40 - r} Q40 ${y} 40 ${y + dir * r} V${50 - dir * r} Q40 50 ${40 + r} 50 H100`;
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 w-full h-full ${side === "right" ? "-scale-x-100" : ""}`}
    >
      <defs>
        <linearGradient id={`hub-glow-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38d9d0" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1a8280" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(2,39,44,0.18)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          {/* Travelling light pulse, staggered per line (left and right offset too) */}
          <path
            d={d}
            pathLength={100}
            fill="none"
            stroke={`url(#hub-glow-${side})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="hub-pulse"
            style={{
              animationDelay: `${i * 0.8 + (side === "right" ? 0.4 : 0)}s`,
              filter: "drop-shadow(0 0 4px rgba(56,217,208,0.9))",
            }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function ServiceHub() {
  const left = SERVICE_PAGES.slice(0, ROWS);
  const right = SERVICE_PAGES.slice(ROWS, ROWS * 2);
  return (
    <section className="w-full bg-white py-12 sm:py-20 lg:py-24">
      <div className={CONTAINER}>
        {/* Section header (same style as Approach) */}
        <div className="mb-10 sm:mb-14 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-zinc-900">
              <span className="w-1.5 h-1.5 bg-[#1a8280]" />
              What we do
            </p>
            <h2 className="mt-4 text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] font-medium tracking-[-0.035em] leading-[1.02] text-zinc-950">
              Everything your business needs, <span className="text-[#1a8280]">connected.</span>
            </h2>
          </div>
          <p className="max-w-[460px] text-sm sm:text-[15px] leading-[1.6] text-zinc-500">
            Each service works on its own, but they&apos;re built to work
            together. Pick one to start, and add more as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(180px,0.7fr)_minmax(0,1fr)] gap-4 lg:gap-0">
          <div className="grid grid-rows-4 gap-4">
            {left.map((s) => <HubCard key={s.slug} service={s} />)}
          </div>

          {/* Mobile / tablet: logo divider between the two card groups */}
          <div className="lg:hidden md:col-span-2 md:order-last flex items-center gap-4 py-2">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#1a8280]/35" />
            <span className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-white ring-1 ring-[#1a8280]/30 shadow-[0_10px_30px_-10px_rgba(26,130,128,0.5)] overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/chronolgo.png" alt="" className="w-full h-full object-contain scale-[1.5]" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#1a8280] whitespace-nowrap">One connected team</span>
            </span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#1a8280]/35" />
          </div>

          {/* Centre: connectors + logo (desktop only) */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-y-0 left-0 w-1/2"><Connectors side="left" /></div>
            <div className="absolute inset-y-0 right-0 w-1/2"><Connectors side="right" /></div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white ring-1 ring-[#1a8280]/30 shadow-[0_12px_40px_-10px_rgba(26,130,128,0.45)] flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/chronolgo.png" alt="Chronodec IT" className="w-full h-full object-contain scale-[1.5]" />
            </div>

            {/* Caption under the logo */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[96px] text-center whitespace-nowrap">
              <p className="text-sm font-semibold tracking-tight text-zinc-950">Chronodec IT</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#1a8280]">One connected team</p>
            </div>
          </div>

          <div className="grid grid-rows-4 gap-4">
            {right.map((s) => <HubCard key={s.slug} service={s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
