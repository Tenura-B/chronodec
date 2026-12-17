import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import CountUp from "@/components/ui/count-up";
import SiteNavbar from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";

const TILE_CLASS =
  "group relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#1a8280]/30 bg-[#03070b]";

const HERO_STATS = [
  { value: "100+", label: "Projects shipped by the team" },
  { value: "50+", label: "Clients we build for" },
  { value: "5+", label: "Years building software" },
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

        {/* Image | Stat card | Image */}
        <div className="mt-8 sm:mt-10 lg:mt-8 grid grid-cols-1 lg:grid-cols-[1.55fr_0.9fr_1.55fr] gap-4 sm:gap-5 lg:flex-1 lg:min-h-[260px] lg:max-h-[640px]">
          <figure className={`${TILE_CLASS} aspect-[16/10] lg:aspect-auto`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/officee222.webp"
              alt="The Chronodec studio"
              className="absolute inset-0 w-full h-full object-cover object-[50%_45%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 bg-gradient-to-t from-[#020304]/85 to-transparent">
              <p className="text-sm font-medium text-white">Our studio</p>
              <p className="text-xs text-white/70">Kandy, Sri Lanka</p>
            </figcaption>
          </figure>

          <div
            className={`${TILE_CLASS} p-6 sm:p-7 flex flex-col justify-between gap-6`}
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 70% at 100% 100%, rgba(15, 138, 110, 0.35) 0%, transparent 70%), linear-gradient(180deg, #04141a 0%, #062b30 100%)",
            }}
          >
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} className={i > 0 ? "pt-5 border-t border-white/10" : ""}>
                <div className="text-[2.2rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em] leading-none text-white">
                  <CountUp value={stat.value} delay={i * 150} />
                </div>
                <p className="mt-1.5 text-xs text-white/65">{stat.label}</p>
              </div>
            ))}
          </div>

          <figure className={`${TILE_CLASS} aspect-[16/10] lg:aspect-auto`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/service-web-mobile.webp"
              alt="Product work by the Chronodec team"
              className="absolute inset-0 w-full h-full object-cover object-[50%_60%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 bg-gradient-to-t from-[#020304]/85 to-transparent">
              <p className="text-sm font-medium text-white">Real client work</p>
              <p className="text-xs text-white/70">From day one</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
