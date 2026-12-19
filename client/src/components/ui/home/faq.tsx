"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { FAQS } from "@/lib/faq-data";
import { SITE } from "@/lib/site";

const BRAND_GRADIENT =
  "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(145deg, #0f8a6e 0%, #065a54 45%, #02272c 100%)";

const SOFT_GLASS_GRADIENT =
  "linear-gradient(145deg, rgba(15, 138, 110, 0.16) 0%, rgba(255, 255, 255, 0.78) 48%, rgba(255, 255, 255, 0.92) 100%)";

export default function FaqSection({
  items = FAQS,
  heading,
}: {
  /** Questions to show; defaults to the general site FAQ. */
  items?: { question: string; answer: string }[];
  /** Optional replacement for the headline. */
  heading?: React.ReactNode;
} = {}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative w-full bg-white text-zinc-950 overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        {/* --- Quote Headline --- */}
        <h2 className="max-w-[1000px] text-[2.1rem] sm:text-[3rem] lg:text-[3.75rem] xl:text-[4.4rem] font-medium tracking-[-0.03em] leading-[1.05] text-zinc-950">
          {heading ?? (
            <>
              Clear answers to help you{" "}
              <span className="text-[#1a8280]">build with confidence.</span>
            </>
          )}
        </h2>

        {/* --- Contact Card + Accordion --- */}
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left Gradient Contact Card */}
          <div
            className="relative lg:col-span-4 rounded-[22px] overflow-hidden p-7 sm:p-9 flex flex-col items-center justify-center text-center gap-5 min-h-[340px] shadow-[0_24px_60px_-24px_rgba(2,39,44,0.5)]"
            style={{ backgroundImage: BRAND_GRADIENT }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 75% 55% at 15% 8%, rgba(255, 255, 255, 0.2) 0%, transparent 65%)",
              }}
            />

            {/* Chat Bubbles Icon */}
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="relative z-10 w-14 h-14"
            >
              <path d="M8 8h22a4 4 0 014 4v12a4 4 0 01-4 4H18l-7 6v-6H8a4 4 0 01-4-4V12a4 4 0 014-4z" />
              <path d="M38 18h2a4 4 0 014 4v12a4 4 0 01-4 4h-1v5l-6-5H22a4 4 0 01-4-4v-2" />
              <path d="M16 15.5a3 3 0 115 1.9c-.9.8-1.5 1.3-1.5 2.4M19.5 22.5h.01" />
            </svg>

            <h3 className="relative z-10 text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] leading-[1.15] text-white max-w-[240px]">
              Do you have more questions?
            </h3>
            <p className="relative z-10 text-xs sm:text-sm leading-relaxed text-white/75 max-w-[260px]">
              Have more questions? We&apos;re here to help with answers, guidance
              and support for your project needs.
            </p>

            <div className="relative z-10 mt-1 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-stretch gap-[2px] shadow-xl">
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
              >
                Direct Mail
              </Link>
              <Link
                href="/contact"
                aria-label="Direct Mail"
                className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
              >
                <EightPointStar className="w-3.5 h-3.5 text-black" />
              </Link>
            </div>

            {/* Second option: chat on WhatsApp (outlined, like the site's secondary buttons) */}
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 border border-white/40 bg-transparent hover:bg-white/10 hover:border-white/70 text-[11px] sm:text-xs tracking-wide text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
              </svg>
              WhatsApp Us
            </a>
            </div>
          </div>

          {/* Right Accordion Cards */}
          <ul className="lg:col-span-8 flex flex-col gap-3 sm:gap-4">
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={item.question}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "border-[#02272c]/40 shadow-[0_18px_44px_-22px_rgba(2,39,44,0.6)]"
                      : "border-[#0f8a6e]/15 backdrop-blur-md hover:border-[#0f8a6e]/35"
                  }`}
                  style={{
                    backgroundImage: isActive ? BRAND_GRADIENT : SOFT_GLASS_GRADIENT,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isActive ? -1 : index)}
                    aria-expanded={isActive}
                    className="w-full flex items-center justify-between gap-6 px-5 sm:px-7 py-4 sm:py-5 text-left cursor-pointer"
                  >
                    <span
                      className={`text-sm sm:text-base lg:text-[1.05rem] font-medium tracking-tight transition-colors ${
                        isActive ? "text-white" : "text-zinc-900"
                      }`}
                    >
                      {item.question}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-white" : "text-zinc-700"
                      }`}
                    >
                      <path d="M3 8h10" />
                      {!isActive && <path d="M8 3v10" />}
                    </svg>
                  </button>

                  {/* Always in the HTML so search engines can read every answer */}
                  <p
                    hidden={!isActive}
                    className="px-5 sm:px-7 pb-5 sm:pb-6 -mt-1 text-sm sm:text-base leading-relaxed text-white/85 max-w-[760px]"
                  >
                    {item.answer}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
