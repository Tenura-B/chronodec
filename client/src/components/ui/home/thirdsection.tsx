import React from "react";
import Link from "next/link";

interface BenefitItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
}

const BENEFITS: BenefitItem[] = [
  {
    id: "support-24-7",
    tag: "01",
    title: "24/7 Dedicated Support",
    subtitle: "— always-on engineering response",
    description:
      "Round-the-clock system monitoring, rapid SLA issue resolution, and direct access to senior engineers whenever your operations need backing.",
  },
  {
    id: "custom-architecture",
    tag: "02",
    title: "Tailored Architecture",
    subtitle: "— built around your workflows",
    description:
      "No rigid templates. Every AI copilot, web platform, mobile app, and ERP pipeline is engineered specifically for how your business scales.",
  },
  {
    id: "transparent-telemetry",
    tag: "03",
    title: "Real-Time Telemetry",
    subtitle: "— measurable impact at every step",
    description:
      "Live BI dashboards, conversion tracking, and transparent milestone reporting ensure every product release drives clear revenue ROI.",
  },
  {
    id: "fast-delivery",
    tag: "04",
    title: "Rapid, Reliable Delivery",
    subtitle: "— from strategy to launch fast",
    description:
      "Structured sprints, automated testing, and resilient cloud deployments bring complex digital systems from concept to production without friction.",
  },
];

export default function ThirdSection() {
  return (
    <section
      id="our-work"
      className="relative w-full bg-[#020304] text-white overflow-hidden border-t border-white/[0.08]"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* --- Full-Width Chronodeck Recolored Reference Artwork --- */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/benefits-backdrop.webp"
        alt="Chronodeck precision engineering showcase"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[22%_center] lg:object-center opacity-95"
      />

      {/* --- Chronodeck Teal / Blue / Violet Atmospheric Gradient Layer --- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 56% 68% at 88% 48%, rgba(34, 229, 212, 0.16) 0%, rgba(56, 152, 255, 0.12) 42%, rgba(110, 100, 255, 0.08) 68%, transparent 92%)",
            "linear-gradient(90deg, rgba(2, 3, 4, 0.18) 0%, rgba(2, 3, 4, 0.36) 38%, rgba(2, 3, 4, 0.62) 100%)",
            "linear-gradient(180deg, rgba(2, 3, 4, 0.72) 0%, rgba(2, 3, 4, 0.12) 22%, rgba(2, 3, 4, 0.12) 82%, rgba(2, 3, 4, 0.78) 100%)",
          ].join(", "),
        }}
      />

      {/* --- Architectural Grid Lines Overlay (Desktop 3-Column Alignment) --- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16"
      >
        <div className="relative w-full h-full border-x border-white/[0.08]">
          <div className="hidden lg:block absolute inset-y-0 left-1/3 w-px bg-white/[0.08]" />
          <div className="hidden lg:block absolute inset-y-0 left-2/3 w-px bg-white/[0.08]" />
          <div className="hidden lg:block absolute inset-x-0 bottom-12 h-px bg-white/[0.08]" />
        </div>
      </div>

      {/* --- Foreground Architectural Content Container --- */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 min-h-[600px] lg:min-h-[680px] xl:min-h-[740px] flex flex-col justify-between">
        {/* Top Metadata Bracket Bar */}
        <div className="flex items-center justify-between py-4 sm:py-5 border-b border-white/[0.08] px-3 sm:px-5">
          <span className="text-[11px] sm:text-xs font-mono tracking-wide text-white/60">
            [ intelligent digital systems ]
          </span>
          <Link
            href="/about"
            className="text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-white hover:opacity-85 transition-opacity"
          >
            [ CHRONO<span className="text-[#22e5d4]">DECK</span> ]
          </Link>
        </div>

        {/* Main Stage */}
        <div className="relative my-auto px-3 sm:px-5 pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24">
          {/* Eyebrow + Headline Spanning Across Left/Center Grid */}
          <div className="relative z-20 max-w-[820px] drop-shadow-[0_6px_26px_rgba(2,3,4,0.95)]">
            <p className="text-xs sm:text-sm text-white/65 tracking-wide mb-2">
              Why partner with us?
            </p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Seen Everywhere,{" "}
              <span className="text-[#22e5d4]">Built to Stand Out.</span>
            </h2>
          </div>

          {/* Right 2-Column Area: Subheading + 2x2 Frosted Benefit Containers */}
          <div className="mt-8 sm:mt-10 lg:mt-6 lg:grid lg:grid-cols-12">
            {/* Left 4 columns stay open to showcase the sculptural hand & crystal strawberry */}
            <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

            {/* Right 8 columns hold the subheading and 2x2 benefit grid */}
            <div className="lg:col-span-8 lg:px-5">
              <div className="pb-4 mb-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm sm:text-base lg:text-lg font-normal text-white/90 tracking-[-0.01em]">
                  4 built-in advantages powering every Chronodeck delivery
                </p>
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22e5d4]">
                  98% Client Satisfaction
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-8">
                {BENEFITS.map((benefit) => (
                  <article
                    key={benefit.id}
                    className="group relative rounded-md border border-white/15 bg-[#050a10]/58 backdrop-blur-md p-5 sm:p-6 transition-all duration-300 hover:border-[#22e5d4]/60 hover:bg-[#07111a]/75 shadow-[0_16px_40px_-16px_rgba(2,3,4,0.85)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-medium tracking-tight text-white leading-snug">
                          {benefit.title}
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-[13px] font-normal text-[#22e5d4]/90">
                          {benefit.subtitle}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-white/40 group-hover:text-[#22e5d4] transition-colors shrink-0">
                        {benefit.tag}
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs sm:text-[13px] text-white/70 leading-[1.6]">
                      {benefit.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
