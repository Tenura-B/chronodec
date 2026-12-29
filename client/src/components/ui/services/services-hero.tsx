import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import CountUp from "@/components/ui/count-up";
import SiteNavbar from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";

const CLIENT_AVATARS = [
  { initials: "AK", from: "#0f8a6e", to: "#02272c" },
  { initials: "SR", from: "#2563eb", to: "#0b1b4a" },
  { initials: "MJ", from: "#7c3aed", to: "#1e1146" },
  { initials: "LT", from: "#0891b2", to: "#082f3a" },
];

const TILE_CLASS =
  "group relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#1a8280]/30 bg-[#03070b]";

export default function ServicesHero() {
  return (
    <section
      className="relative w-full lg:min-h-[100svh] flex flex-col bg-[#020304] text-white overflow-hidden"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* Home-page atmospheric background, with an extra deep-teal wash across the top */}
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
        <SiteNavbar active="about" />

        {/* Centered title + description */}
        <div className="mt-8 sm:mt-10 lg:mt-8 flex flex-col items-center text-center">
          <h1 className="max-w-[860px] text-balance text-[2.1rem] sm:text-[3.1rem] lg:text-[3.3rem] xl:text-[3.6rem] font-light tracking-[-0.025em] leading-[1.08] text-white/95">
            A software company in <span className="whitespace-nowrap">Sri Lanka,</span>{" "}
            <span className="text-[#38d9d0]">built around your growth.</span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-[620px] text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/70">
            Chronodec IT is a software development company based in Kandy, Sri
            Lanka. We build custom web and mobile apps, ERP systems, e-commerce
            stores and AI automation for businesses in Sri Lanka and worldwide.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {/* Dual-split primary button (same as the home hero) */}
            <div className="inline-flex items-stretch gap-[2px] shadow-xl">
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
              >
                Start a Project
              </Link>
              <Link
                href="/contact"
                aria-label="Start a Project"
                className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
              >
                <EightPointStar className="w-3.5 h-3.5 text-black" />
              </Link>
            </div>

            {/* Outlined secondary button with icon (same as the home hero) */}
            <Link
              href="/work"
              className="flex items-center gap-2.5 px-4 py-2.5 border border-white/25 bg-transparent hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
            >
              <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-white/85" aria-hidden="true">
                <path d="M2.5 1.8v8.4L10 6z" />
              </svg>
              <span>See Our Work</span>
            </Link>
          </div>
        </div>

        {/* Image | Stat card | Image */}
        <div className="mt-8 sm:mt-10 lg:mt-8 grid grid-cols-1 lg:grid-cols-[1.55fr_0.9fr_1.55fr] gap-4 sm:gap-5 lg:flex-1 lg:min-h-[260px] lg:max-h-[640px]">
          {/* Left image */}
          <figure className={`${TILE_CLASS} aspect-[16/10] lg:aspect-auto`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/chronooff.webp"
              alt="Inside the Chronodec studio"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[50%_58%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] backdrop-blur-lg bg-gradient-to-t from-[#020304]/85 via-[#020304]/40 to-transparent"
              style={{
                maskImage: "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-white leading-tight">
                Design &amp; Engineering
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-white/70">
                Interfaces and code crafted together.
              </p>
            </figcaption>
          </figure>

          {/* Center stat card */}
          <div
            className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#1a8280]/35 p-6 sm:p-7 flex flex-col justify-between min-h-[260px] lg:min-h-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 70% at 100% 100%, rgba(15, 138, 110, 0.35) 0%, transparent 70%), linear-gradient(180deg, #04141a 0%, #062b30 100%)",
            }}
          >
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-tight text-white max-w-[160px]">
              Projects Delivered
            </h3>

            <div className="text-[3rem] sm:text-[3.4rem] font-semibold tracking-[-0.03em] leading-none text-white">
              <CountUp value="10+" />
            </div>

            <div className="flex items-center">
              {CLIENT_AVATARS.map((avatar, idx) => (
                <span
                  key={avatar.initials}
                  className={`w-10 h-10 rounded-full border-2 border-white/90 flex items-center justify-center text-[11px] font-semibold text-white ${
                    idx > 0 ? "-ml-1.5" : ""
                  }`}
                  style={{ backgroundImage: `linear-gradient(135deg, ${avatar.from}, ${avatar.to})` }}
                >
                  {avatar.initials}
                </span>
              ))}
            </div>
          </div>

          {/* Right image */}
          <figure className={`${TILE_CLASS} aspect-[16/10] lg:aspect-auto`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/office1.jpg"
              alt="Chronodec team collaborating in the office"
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[50%_70%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] backdrop-blur-lg bg-gradient-to-t from-[#020304]/85 via-[#020304]/40 to-transparent"
              style={{
                maskImage: "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-white leading-tight">
                Built Together
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-white/70">
                Strategy and craft, side by side with you.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
