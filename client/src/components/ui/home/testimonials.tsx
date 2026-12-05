"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "“With Chronodeck, the results exceeded every expectation — sharp engineering paired with intelligent product design drove a measurable surge in direct bookings and customer retention.”",
    name: "Renee Wells",
    role: "Head of Digital Operations, Quotient",
    initials: "RW",
  },
  {
    quote:
      "“Their Cloud PMS and AI automation workflows cut our front-desk turnaround time in half while unifying real-time inventory across every property in our portfolio.”",
    name: "Marcus Vance",
    role: "VP of Hospitality Systems, Horizon Hotels",
    initials: "MV",
  },
  {
    quote:
      "“Chronodeck delivered our custom e-commerce platform and ERP sync ahead of schedule with zero downtime and instant visibility across fulfillment.”",
    name: "Elena Rostova",
    role: "Chief Product Officer, Stratos Commerce",
    initials: "ER",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-white text-zinc-950 overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* --- Section Title --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 sm:pb-12">
          <div className="max-w-[740px]">
            <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">
              Client Testimonials
            </p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
              Trusted by Ambitious{" "}
              <span className="text-[#1a8280]">Teams &amp; Founders.</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 self-start lg:self-end px-3.5 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a8280]" />
            <span>98% Client Satisfaction</span>
          </span>
        </div>

        {/* --- 2-Card Asymmetric Testimonial & CTA Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left Wide Dark Testimonial Card */}
          <article className="relative lg:col-span-8 rounded-[22px] overflow-hidden bg-[#03070b] text-white border border-[#1a8280]/35 shadow-[0_24px_60px_-24px_rgba(2,3,4,0.38)] min-h-[380px] sm:min-h-[420px] p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            {/* Chronodeck Subtle Radial Gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: [
                  "radial-gradient(ellipse 65% 58% at 88% 8%, rgba(34, 229, 212, 0.20) 0%, rgba(56, 152, 255, 0.14) 38%, rgba(110, 100, 255, 0.08) 65%, transparent 86%)",
                  "linear-gradient(180deg, rgba(4, 15, 22, 0.45) 0%, rgba(2, 3, 4, 0.96) 100%)",
                ].join(", "),
              }}
            />

            {/* Luminous Top Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22e5d4]/50 to-transparent"
            />

            {/* Top Row: Heading + Stacked Brand Mark */}
            <div className="relative z-10 flex items-start justify-between gap-6">
              <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-medium tracking-[-0.025em] leading-[1.15] text-white max-w-[340px]">
                What our customers are saying
              </h3>

              {/* Architectural Geometric Mark */}
              <div aria-hidden="true" className="hidden sm:flex flex-col items-end gap-1.5 opacity-25 shrink-0 pt-1">
                <span className="w-12 h-3 rounded-sm rounded-br-lg bg-[#22e5d4]" />
                <span className="w-10 h-3 rounded-sm rounded-br-lg bg-[#3898ff]" />
                <span className="w-7 h-3 rounded-sm rounded-br-lg bg-[#6e64ff]" />
              </div>
            </div>

            {/* Middle Quote */}
            <blockquote className="relative z-10 text-base sm:text-lg lg:text-[1.28rem] font-light leading-[1.6] text-white/85 max-w-[660px]">
              {current.quote}
            </blockquote>

            {/* Bottom Row: Author Info + Carousel Controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3.5">
                {/* Avatar Slot (Monogram ready for <img> later) */}
                <div className="w-11 h-11 rounded-full border border-[#22e5d4]/45 bg-gradient-to-br from-[#0e3942] via-[#071c2b] to-[#17163b] flex items-center justify-center text-xs font-mono font-semibold text-[#22e5d4] shrink-0">
                  {current.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white leading-snug">
                    {current.name}
                  </div>
                  <div className="text-xs text-white/55 mt-0.5">
                    {current.role}
                  </div>
                </div>
              </div>

              {/* Prev / Next Circular Buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] text-white/75 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 8h-9M7 4.5L3.5 8 7 11.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full bg-[#22e5d4] hover:bg-[#38d9d0] text-[#020304] flex items-center justify-center shadow-[0_0_24px_-4px_rgba(34,229,212,0.65)] transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9M9 4.5L12.5 8 9 11.5" />
                  </svg>
                </button>
              </div>
            </div>
          </article>

          {/* Right Accent Gradient CTA Card */}
          <Link
            href="/about"
            className="group relative lg:col-span-4 rounded-[22px] overflow-hidden p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-12 min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] shadow-[0_24px_60px_-24px_rgba(26,130,128,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(145deg, #0f8a6e 0%, #065a54 45%, #02272c 100%)",
            }}
          >
            {/* Subtle Inner Luminous Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 75% 60% at 15% 10%, rgba(255, 255, 255, 0.28) 0%, transparent 65%)",
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-medium tracking-[-0.025em] leading-[1.15] text-white max-w-[260px]">
                Ready to start your success journey?
              </h3>
              <EightPointStar className="w-5 h-5 text-white/80 shrink-0 mt-1" />
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4">
              <span className="text-xs sm:text-sm font-medium text-white/90 leading-snug max-w-[175px]">
                Get started with a free consultation
              </span>

              <span
                aria-hidden="true"
                className="w-14 h-14 rounded-full bg-[#020304] text-[#22e5d4] flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
              >
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 9h11M10.5 5L14.5 9l-4 4" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
