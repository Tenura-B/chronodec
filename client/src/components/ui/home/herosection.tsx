"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import CountUp from "@/components/ui/count-up";
import { EightPointStar } from "@/components/ui/eight-point-star";
import SiteNavbar from "@/components/ui/site-navbar";

import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";

// Sparse subtle glowing dust specks matching the reference hero composition
const AMBIENT_SPECKS = [
  { left: "94.8%", top: "16.5%", size: 4, color: "rgba(210, 205, 245, 0.65)", blur: 1 },
  { left: "78.2%", top: "27.2%", size: 5, color: "rgba(205, 195, 245, 0.60)", blur: 1.5 },
  { left: "48.6%", top: "24.8%", size: 3, color: "rgba(220, 240, 245, 0.65)", blur: 0.5 },
  { left: "52.9%", top: "31.2%", size: 2.5, color: "rgba(220, 240, 245, 0.55)", blur: 0.5 },
  { left: "46.4%", top: "67.8%", size: 4, color: "rgba(215, 215, 250, 0.60)", blur: 1 },
  { left: "30.7%", top: "89.2%", size: 3.5, color: "rgba(200, 205, 245, 0.55)", blur: 1 },
  { left: "26.6%", top: "93.1%", size: 2.5, color: "rgba(195, 200, 240, 0.50)", blur: 0.5 },
];

const HERO_METRICS = [
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const torusWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) * 0.001;
      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * 0.06;
      ptr.y += (ptr.targetY - ptr.y) * 0.06;

      if (torusWrapRef.current) {
        const rx = -ptr.y * 5.5 + Math.sin(elapsed * 0.6) * 1.2;
        const ry = ptr.x * 6.5 + Math.cos(elapsed * 0.5) * 1.4;
        const tx = ptr.x * 8;
        const ty = ptr.y * 6 + Math.sin(elapsed * 0.8) * 3;
        torusWrapRef.current.style.transform = `perspective(1200px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  }, []);

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full md:min-h-screen lg:h-screen bg-[#020304] text-white overflow-hidden flex flex-col justify-between select-none"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* --- Multi-Layer Soft Atmospheric Background Gradients --- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundColor: HERO_BACKGROUND_COLOR,
          backgroundImage: HERO_BACKGROUND_IMAGE,
        }}
      />

      {/* --- Sparse Ambient Bokeh Specks --- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {AMBIENT_SPECKS.map((speck, idx) => (
          <span
            key={idx}
            className="absolute rounded-full"
            style={{
              left: speck.left,
              top: speck.top,
              width: `${speck.size}px`,
              height: `${speck.size}px`,
              backgroundColor: speck.color,
              filter: `blur(${speck.blur}px)`,
              boxShadow: `0 0 ${speck.size * 2}px ${speck.color}`,
            }}
          />
        ))}
      </div>

      {/* --- Responsive Hero Stage (keeps composition balanced on wide & ultrawide screens) --- */}
      <div className="relative z-10 flex-1 w-full max-w-[1800px] mx-auto flex flex-col justify-between">
        {/* --- Right-Shifted Glowing Neural Particle Brain --- */}
        <div
          aria-hidden="true"
          className="pointer-events-none order-2 md:order-none relative md:absolute md:left-[68%] lg:left-[71%] xl:left-[72%] md:top-[48%] md:-translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center md:opacity-90 lg:opacity-100"
        >
          <div ref={torusWrapRef} className="will-change-transform flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brain.webp"
              alt="Glowing Teal-to-Violet Neural Particle Brain"
              decoding="async"
              fetchPriority="high"
              className="h-[32vh] sm:h-[40vh] md:h-[74vh] lg:h-[88vh] xl:h-[94vh] 2xl:h-[96vh] max-h-[920px] w-auto max-w-[92vw] md:max-w-[74vw] lg:max-w-[78vw] xl:max-w-[82vw] object-contain"
            />
          </div>
        </div>

        <SiteNavbar active="home" className="order-1 md:order-none" />

        {/* --- Main Hero Composition --- */}
        <div className="order-3 md:order-none relative z-20 flex-1 w-full px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 pt-2 md:pt-8 lg:pt-10 pb-4 sm:pb-6 xl:pb-8 flex flex-col justify-between gap-6 md:gap-8 pointer-events-none">
          {/* Left Hero Column: Headline, Subtitle, CTAs & Metrics */}
          <div className="my-auto max-w-[560px] lg:max-w-[640px] xl:max-w-[700px] 2xl:max-w-[760px] py-2 pointer-events-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.8)]">
            {/* Headline */}
            <h1 className="text-[2.6rem] sm:text-[3.8rem] lg:text-[4.8rem] xl:text-[5.25rem] 2xl:text-[5.75rem] font-light tracking-[-0.02em] text-white/95 leading-[1.05]">
              Build Smarter.
              <br />
              Grow Faster.
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-5 xl:mt-6 text-[12.5px] sm:text-[14px] xl:text-[15.5px] 2xl:text-[16.5px] font-light text-white/75 leading-[1.6] max-w-[450px] xl:max-w-[500px]">
              Chronodec IT is a software company from Sri Lanka, working with clients worldwide. We turn bold ideas into websites, apps and intelligent software that drive real business growth.
            </p>

            {/* Action Buttons Row (preserving existing rectangular & dual-split button styles) */}
            <div className="mt-6 sm:mt-7 xl:mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-stretch gap-[2px] shadow-xl">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Start a Project
                </Link>
                <Link
                  href="/contact"
                  aria-label="Start a Project"
                  className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  <EightPointStar className="w-3.5 h-3.5 text-black" />
                </Link>
              </div>

              <Link
                href="/work"
                className="flex items-center gap-2.5 px-4 py-2.5 border border-white/25 bg-transparent hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 12 12"
                  fill="currentColor"
                  className="w-2.5 h-2.5 text-white/85"
                  aria-hidden="true"
                >
                  <path d="M2.5 1.8v8.4L10 6z" />
                </svg>
                <span>View Our Work</span>
              </Link>
            </div>

            {/* Key Metrics Row */}
            <div className="mt-7 sm:mt-9 xl:mt-11 flex flex-wrap items-center gap-5 sm:gap-7 xl:gap-9">
              {HERO_METRICS.map((metric, idx) => (
                <React.Fragment key={metric.label}>
                  {idx > 0 && <span aria-hidden="true" className="h-7 xl:h-8 w-px bg-white/15" />}
                  <div>
                    <div className="text-lg sm:text-xl xl:text-2xl font-medium tracking-tight text-white/95 leading-none">
                      <CountUp value={metric.value} delay={600 + idx * 150} />
                    </div>
                    <div className="mt-1.5 text-[10px] sm:text-[11px] xl:text-xs text-white/55 tracking-wide">
                      {metric.label}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Bottom Footer Row: Strategy Tagline & Center Scroll Indicator */}
          <div className="relative w-full flex flex-col md:flex-row md:items-end justify-between gap-5 min-h-[44px]">
            {/* Bottom-Left Tagline */}
            <div className="flex items-center gap-3.5 pointer-events-auto pb-1">
              <span aria-hidden="true" className="w-10 sm:w-14 h-px bg-white/25" />
              <p className="text-[9.5px] sm:text-[10.5px] xl:text-[11px] tracking-[0.14em] uppercase text-white/65">
                FROM STRATEGY TO INNOVATION
              </p>
            </div>

            {/* Bottom-Center Scroll Indicator */}
            <div className="hidden md:flex items-center justify-center pointer-events-auto md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0">
              <a
                href="#services"
                aria-label="Scroll down"
                className="w-6 h-11 rounded-full border border-white/25 bg-white/[0.03] hover:border-white/45 transition-colors flex flex-col items-center justify-center gap-1 text-white/75"
              >
                <span className="w-4 h-4 rounded-full bg-white/15 flex items-center justify-center">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-2.5 h-2.5"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 2.5v6.5M3.5 6.5L6 9l2.5-2.5" />
                  </svg>
                </span>
                <svg
                  viewBox="0 0 10 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="w-2 h-1.5 text-white/55"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M1.5 1.5L5 4.5l3.5-3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

