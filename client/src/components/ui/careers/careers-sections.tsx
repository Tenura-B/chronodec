import React from "react";
import { EightPointStar } from "@/components/ui/eight-point-star";

const PERKS = [
  { title: "Real ownership", text: "Own features end to end, from first sketch to production, on products clients actually use." },
  { title: "Learn every week", text: "Pair with senior engineers and designers, weekly knowledge shares and a budget for courses." },
  { title: "Flexible hybrid", text: "Work from our Kandy studio or remotely. We care about outcomes, not hours at a desk." },
  { title: "Modern stack", text: "Next.js, React Native, cloud-native APIs and applied AI. No legacy maintenance treadmill." },
  { title: "Clear growth path", text: "Regular reviews with clear expectations, so you always know what the next level looks like." },
  { title: "Good people", text: "A small, supportive team that gives honest feedback and celebrates shipped work together." },
];

const STEPS = [
  { title: "Apply", text: "Send your CV and portfolio or GitHub. A short note on why you want to join goes a long way." },
  { title: "Intro call", text: "A relaxed 30-minute chat about your experience, what you want to learn and how we work." },
  { title: "Skills task", text: "A small, practical task that mirrors real work. Paid for senior roles, never longer than a few hours." },
  { title: "Meet the team", text: "Meet the people you'd work with, ask anything, and get an offer within a week." },
];

export function CareersPerks() {
  return (
    <section className="relative w-full bg-white text-zinc-950 overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">Why Chronodec</p>
        <h2 className="max-w-[820px] text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] font-medium tracking-[-0.025em] leading-[1.08]">
          A place to do the{" "}
          <span className="text-[#1a8280]">best work of your career.</span>
        </h2>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PERKS.map((perk, i) => (
            <article
              key={perk.title}
              className="rounded-[22px] border border-[#0f8a6e]/15 bg-zinc-50 p-6 sm:p-7 hover:border-[#0f8a6e]/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-[0.14em] text-[#1a8280]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <EightPointStar className="w-4 h-4 text-[#1a8280]/70" />
              </div>
              <h3 className="mt-6 text-lg sm:text-xl font-medium tracking-tight">{perk.title}</h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-zinc-600">{perk.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CareersProcess() {
  return (
    <section className="relative w-full bg-white text-zinc-950 overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">How We Hire</p>
        <h2 className="max-w-[760px] text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] font-medium tracking-[-0.025em] leading-[1.08]">
          A simple, <span className="text-[#1a8280]">respectful process.</span>
        </h2>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((step, i) => (
            <article key={step.title} className="relative rounded-[22px] border border-zinc-200 p-6 sm:p-7">
              <span className="text-[2.6rem] font-medium tracking-tight leading-none text-[#1a8280]/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-zinc-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
