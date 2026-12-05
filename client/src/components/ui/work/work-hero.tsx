import React from "react";
import SiteNavbar, { type NavbarPage } from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";

interface WorkHeroProps {
  active?: NavbarPage;
  title?: string;
  accent?: string;
  description?: string;
  /** Make the hero fill the viewport height (children stretch to fill the rest). */
  fullHeight?: boolean;
  children?: React.ReactNode;
}

/** Shared page hero (home background, centered title + description). */
export default function WorkHero({
  active = "work",
  title = "Our work, built to",
  accent = "make an impact.",
  description = "A selection of websites, brands and digital products we have designed and engineered for ambitious businesses, from first sketch to launch and beyond.",
  fullHeight = false,
  children,
}: WorkHeroProps) {
  return (
    <section
      className={`relative w-full flex flex-col bg-[#020304] text-white overflow-hidden ${fullHeight ? "lg:min-h-[100svh]" : ""}`}
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* Same atmospheric background as the Home and About heroes */}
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

      {/* Soft fade into the project list below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 bg-gradient-to-b from-transparent to-[#020304]"
      />

      <div
        className={`relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 ${
          fullHeight ? "flex-1 flex flex-col pb-6 sm:pb-8" : "pb-14 sm:pb-16 lg:pb-20"
        }`}
      >
        <SiteNavbar active={active} />

        <div className="mt-8 sm:mt-10 lg:mt-12 flex flex-col items-center text-center">
          <h1 className="max-w-[860px] text-balance text-[2.1rem] sm:text-[3.1rem] lg:text-[3.3rem] xl:text-[3.6rem] font-light tracking-[-0.025em] leading-[1.08] text-white/95">
            {title}{" "}
            <span className="text-[#38d9d0]">{accent}</span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-[620px] text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/70">
            {description}
          </p>
        </div>

        {children}
      </div>
    </section>
  );
}
