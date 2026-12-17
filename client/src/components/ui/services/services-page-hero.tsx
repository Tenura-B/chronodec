import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import PartnerLogoStrip, { type PartnerLogo } from "@/components/ui/partner-logo-strip";
import { SERVICES, SERVICE_ICON_PATHS } from "@/lib/services";
import SiteNavbar from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";
import { CONTAINER } from "./services-shared";

function ServiceIcon({ icon, className }: { icon: (typeof SERVICES)[number]["icon"]; className: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={SERVICE_ICON_PATHS[icon]} />
    </svg>
  );
}

const SERVICE_LOGOS: PartnerLogo[] = SERVICES.map((s) => ({
  name: s.label,
  mark: <ServiceIcon icon={s.icon} className="w-6 h-6 sm:w-7 sm:h-7" />,
}));

export default function ServicesPageHero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: HERO_BACKGROUND_COLOR,
          backgroundImage: [
            "radial-gradient(ellipse 70% 60% at 85% 20%, rgba(8, 72, 74, 0.55) 0%, rgba(4, 38, 42, 0.25) 45%, rgba(2, 3, 4, 0) 80%)",
            HERO_BACKGROUND_IMAGE,
          ].join(", "),
        }}
      />

      <div className={`relative ${CONTAINER}`}>
        <SiteNavbar active="services" />

        {/* Centered title + description + buttons (same sizes as the about hero) */}
        <div className="pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 flex flex-col items-center text-center">
          <div className="flex flex-col items-center">
            <h1 className="max-w-[860px] text-balance text-[2.1rem] sm:text-[3.1rem] lg:text-[3.3rem] xl:text-[3.6rem] font-light tracking-[-0.025em] leading-[1.08] text-white/95">
              Eight services,{" "}
              <span className="text-[#38d9d0]">one team behind every launch.</span>
            </h1>

            <p className="mt-4 sm:mt-5 max-w-[620px] text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/70">
              Pick one service or combine several. Design, engineering, AI and
              marketing all run through a single Chronodec IT team, so
              nothing gets lost between handoffs.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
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
              <Link
                href="/work"
                className="flex items-center gap-2.5 px-4 py-2.5 border border-white/25 hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
              >
                <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-white/85" aria-hidden="true">
                  <path d="M2.5 1.8v8.4L10 6z" />
                </svg>
                <span>See Our Work</span>
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Same logo carousel as the about page, showing our services */}
      <div className="relative">
        <PartnerLogoStrip
          theme="dark"
          items={SERVICE_LOGOS}
          fades={false}
          caption={
            <>
              EIGHT SERVICES,
              <br />
              ONE CHRONODEC TEAM.
            </>
          }
        />
      </div>
    </section>
  );
}
