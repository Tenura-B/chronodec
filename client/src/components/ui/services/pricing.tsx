"use client";

import React, { useState } from "react";
import Link from "next/link";

// Section background: the brand green, kept light/mid so it is not too dark.
const SECTION_GRADIENT =
  "radial-gradient(ellipse 70% 60% at 85% 0%, rgba(56, 217, 208, 0.28) 0%, transparent 62%), linear-gradient(145deg, #12a082 0%, #0c8574 50%, #08675f 100%)";

// Featured plan card: deeper green so it stands out on the section background.
const FEATURED_GRADIENT =
  "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(160deg, #065a54 0%, #04383a 55%, #02272c 100%)";

interface Plan {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number; // per month, billed yearly
  features: string[];
  featured?: boolean;
}

// Placeholder plans and prices. Edit freely.
const PLANS: Plan[] = [
  {
    name: "Basic Plan",
    tagline: "Ideal for small businesses",
    monthly: 29,
    yearly: 23,
    features: [
      "5-page responsive website",
      "Modern UI design",
      "Basic SEO setup",
      "Contact & lead forms",
      "1 month of support",
    ],
  },
  {
    name: "Business Plan",
    tagline: "For growing businesses",
    monthly: 59,
    yearly: 47,
    featured: true,
    features: [
      "Everything in Basic plan",
      "Custom web app or CMS",
      "AI chatbot integration",
      "Analytics & reporting",
      "3 months of support",
    ],
  },
  {
    name: "Premium Plan",
    tagline: "Ideal for enterprises seeking scale",
    monthly: 99,
    yearly: 79,
    features: [
      "Everything in Business plan",
      "ERP & e-commerce integration",
      "AI agents & automation",
      "Dedicated team & priority support",
      "Ongoing growth & SEO",
    ],
  },
];

function Check({ featured }: { featured?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={`w-3.5 h-3.5 shrink-0 ${featured ? "text-[#0f8a6e]" : "text-zinc-800"}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="relative w-full text-white overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundImage: SECTION_GRADIENT, fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[900px]">
            <p className="text-xs sm:text-sm text-white/70 tracking-wide mb-2">Pricing</p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Simple plans that{" "}
              <span className="text-[#b9fff4]">grow with you.</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-sm sm:text-[15px] leading-[1.65] text-white/75">
              Unlock potential with plans designed for your growth, from your first
              website to a fully automated digital business.
            </p>
          </div>

          {/* Monthly / Yearly toggle */}
          <div className="flex items-center gap-3 text-xs text-white/80">
            <span className={yearly ? "text-white/55" : "font-medium text-white"}>Monthly</span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly"
              onClick={() => setYearly((v) => !v)}
              className="relative w-12 h-6 rounded-full bg-[#02272c] cursor-pointer"
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-[#38d9d0] transition-transform duration-300 ${
                  yearly ? "translate-x-6" : ""
                }`}
              />
            </button>
            <span className={yearly ? "font-medium text-white" : "text-white/55"}>Yearly</span>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#065a54] text-[11px] font-medium">
              Save 20%
            </span>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {PLANS.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const f = plan.featured;
            return (
              <article
                key={plan.name}
                className={`flex flex-col rounded-[26px] p-3 sm:p-3.5 ${
                  f
                    ? "text-white border border-[#02272c]/50 shadow-[0_30px_70px_-30px_rgba(2,39,44,0.8)] md:-my-4"
                    : "bg-white text-zinc-950 border border-white/60 shadow-[0_24px_50px_-30px_rgba(2,39,44,0.55)]"
                }`}
                style={f ? { backgroundImage: FEATURED_GRADIENT } : undefined}
              >
                <div className="px-3 sm:px-4 pt-4 pb-5">
                  <h3 className="text-base font-medium">{plan.name}</h3>
                  <p className={`mt-1 text-[13px] ${f ? "text-white/70" : "text-zinc-500"}`}>
                    {plan.tagline}
                  </p>

                  <p className="mt-6 flex items-baseline gap-1.5">
                    <span className={`text-sm ${f ? "text-[#38d9d0]" : "text-zinc-500"}`}>$</span>
                    <span
                      className={`text-[3.2rem] leading-none font-medium tracking-tight ${
                        f ? "text-[#38d9d0]" : "text-zinc-950"
                      }`}
                    >
                      {price}
                    </span>
                    <span className={`text-xs ${f ? "text-white/70" : "text-zinc-500"}`}>
                      /monthly
                    </span>
                  </p>

                  <Link
                    href="#contact"
                    className={`mt-6 flex items-center justify-center w-full rounded-full py-3 text-[13px] font-medium transition-colors ${
                      f
                        ? "bg-[#38d9d0] text-[#02272c] hover:bg-[#5eead4]"
                        : "border border-zinc-300 text-zinc-900 hover:bg-zinc-50"
                    }`}
                  >
                    Select Plan
                  </Link>
                </div>

                <ul
                  className={`flex-1 rounded-[18px] px-5 py-5 space-y-3.5 ${
                    f ? "bg-white text-zinc-800" : "bg-zinc-100 text-zinc-800"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-[13px]">
                      <Check featured={f} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
