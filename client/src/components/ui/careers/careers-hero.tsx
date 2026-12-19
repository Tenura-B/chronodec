import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import TeamVoices from "@/components/ui/careers/team-voices";
import SiteNavbar from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";

const TILE_CLASS =
  "group relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#1a8280]/30 bg-[#03070b]";

const PERKS = [
  {
    label: "Appreciation & gifts",
    icon: (
      <>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M5 12v8h14v-8M12 8v12M12 8S10.5 4 8 4a2 2 0 0 0 0 4M12 8s1.5-4 4-4a2 2 0 0 1 0 4" />
      </>
    ),
  },
  {
    label: "On-time payments",
    icon: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M6 9.5v5M18 9.5v5" />
      </>
    ),
  },
  {
    label: "Employee development plans",
    icon: <path d="M12 21v-9M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5ZM12 14c0-3.4-2.6-5.5-6-5.5 0 3.4 2.6 5.5 6 5.5ZM8 21h8" />,
  },
  {
    label: "Enjoyable moments at work",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14.5s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01" />
      </>
    ),
  },
];

export default function CareersHero() {
  return (
    <section
      className="relative w-full lg:min-h-[100svh] flex flex-col bg-[#020304] text-white overflow-hidden"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* Same atmospheric background as the About hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundColor: HERO_BACKGROUND_COLOR,
          backgroundImage: [
            "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(8, 72, 74, 0.6) 0%, rgba(4, 38, 42, 0.3) 45%, rgba(2, 3, 4, 0) 80%)",
            HERO_BACKGROUND_IMAGE,
          ].join(", "),
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col px-4 sm:px-7 lg:px-10 xl:px-14 pb-8 sm:pb-10 lg:pb-8">
        <SiteNavbar active="careers" />

        <div className="mt-8 sm:mt-10 lg:mt-8 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#38d9d0]">
            <EightPointStar className="w-3 h-3" />
            Careers at Chronodec
          </span>

          <h1 className="mt-4 max-w-[880px] text-balance text-[2.1rem] sm:text-[3.1rem] lg:text-[3.3rem] xl:text-[3.6rem] font-light tracking-[-0.025em] leading-[1.08] text-white/95">
            Build the work you&apos;ll{" "}
            <span className="text-[#38d9d0]">be proud to show.</span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-[620px] text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/70">
            We&apos;re a small, ambitious team of designers, engineers and marketers in Sri Lanka.
            Join us to ship real products for real clients, learn fast, and grow with a
            studio that takes craft seriously.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-stretch gap-[2px] shadow-xl">
              <Link
                href="#open-roles"
                className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
              >
                See Open Roles
              </Link>
              <Link
                href="#open-roles"
                aria-label="See Open Roles"
                className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
              >
                <EightPointStar className="w-3.5 h-3.5 text-black" />
              </Link>
            </div>

            <Link
              href="/about"
              className="flex items-center gap-2.5 px-4 py-2.5 border border-white/25 bg-transparent hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
            >
              <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-white/85" aria-hidden="true">
                <path d="M2.5 1.8v8.4L10 6z" />
              </svg>
              <span>Meet the Studio</span>
            </Link>
          </div>
        </div>

        {/* Text card | Image carousel with team quotes | Perks */}
        <div className="mt-8 sm:mt-10 lg:mt-8 grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr_1fr] gap-4 sm:gap-5 lg:flex-1 lg:min-h-[260px] lg:max-h-[640px]">
          <div
            className={`${TILE_CLASS} p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-[220px]`}
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 70% at 100% 100%, rgba(15, 138, 110, 0.35) 0%, transparent 70%), linear-gradient(180deg, #04141a 0%, #062b30 100%)",
            }}
          >
            <EightPointStar className="w-6 h-6 text-[#38d9d0]" />
            <p className="text-[1.3rem] sm:text-[1.5rem] lg:text-[1.35rem] xl:text-[1.6rem] font-light tracking-[-0.02em] leading-[1.3] text-white/95">
              Chronodec is a place where you{" "}
              <span className="text-[#38d9d0]">grow professionally</span> while keeping balance,
              purpose and peace of mind.
            </p>
          </div>

          <figure className={`${TILE_CLASS} aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto`}>
            <TeamVoices />
          </figure>

          <ul className="flex flex-col gap-3 sm:gap-4 lg:justify-center">
            {PERKS.map((perk) => (
              <li
                key={perk.label}
                className="flex flex-1 lg:max-h-[110px] items-center gap-4 rounded-2xl border border-[#1a8280]/60 bg-[#03070b]/80 px-5 py-4 sm:py-5 transition-colors hover:border-[#38d9d0]"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-[#38d9d0]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{perk.icon}</svg>
                <span className="text-[15px] sm:text-[17px] font-medium tracking-[-0.01em] text-white">{perk.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
