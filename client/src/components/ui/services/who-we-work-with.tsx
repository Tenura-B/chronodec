import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";

// Same layout and card style as the home page's third section ("Why partner with us?").
const CLIENT_TYPES = [
  { tag: "01", title: "Start-ups & founders", subtitle: "— from idea to first launch", description: "MVPs, landing pages and investor-ready products built fast, without cutting corners you'll pay for later." },
  { tag: "02", title: "Small & medium businesses", subtitle: "— systems that grow with you", description: "Websites, ERP and automation that replace spreadsheets and busywork as your team expands." },
  { tag: "03", title: "Retail & e-commerce", subtitle: "— stores wired to your stock", description: "Online shops connected to inventory, payments and fulfilment, so every order flows through one system." },
  { tag: "04", title: "Hotels & tourism", subtitle: "— bookings and visibility", description: "Fast booking sites, SEO and social campaigns that put you in front of travellers before they decide." },
  { tag: "05", title: "Manufacturing & distribution", subtitle: "— operations in one view", description: "Inventory, purchasing and reporting brought together so you always know what's moving and what's not." },
  { tag: "06", title: "Education & training", subtitle: "— portals people actually use", description: "Student portals, course platforms and apps that make learning and admin simpler for everyone." },
  { tag: "07", title: "Healthcare & clinics", subtitle: "— booking and records", description: "Appointment booking, patient records and reminders, built with privacy and reliability first." },
  { tag: "08", title: "International clients", subtitle: "— remote delivery, any time zone", description: "Clear communication, overlapping work hours and weekly demos for teams outside Sri Lanka." },
];

export default function WhoWeWorkWith() {
  return (
    <section
      className="relative w-full bg-[#020304] text-white overflow-hidden border-t border-white/[0.08]"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* Artwork on the left, kept clear of the cards */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/teal.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-[20%] sm:-left-[10%] lg:left-[-4%] top-1/2 -translate-y-1/2 w-[110%] sm:w-[80%] lg:w-[44%] max-w-[820px] opacity-40 lg:opacity-90"
      />

      {/* Atmospheric gradient layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 56% 68% at 88% 48%, rgba(34, 229, 212, 0.14) 0%, rgba(56, 152, 255, 0.10) 42%, rgba(110, 100, 255, 0.06) 68%, transparent 92%)",
            "linear-gradient(90deg, rgba(2, 3, 4, 0.1) 0%, rgba(2, 3, 4, 0.36) 38%, rgba(2, 3, 4, 0.62) 100%)",
            "linear-gradient(180deg, rgba(2, 3, 4, 0.72) 0%, rgba(2, 3, 4, 0.12) 22%, rgba(2, 3, 4, 0.12) 82%, rgba(2, 3, 4, 0.78) 100%)",
          ].join(", "),
        }}
      />

      {/* Architectural grid lines */}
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

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 min-h-[600px] lg:min-h-[680px] xl:min-h-[740px] flex flex-col justify-between">
        {/* Top bracket bar */}
        <div className="flex items-center justify-between py-4 sm:py-5 border-b border-white/[0.08] px-3 sm:px-5">
          <span className="text-[11px] sm:text-xs font-mono tracking-wide text-white/60">
            [ who we work with ]
          </span>
          <Link
            href="/work"
            className="text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-white hover:opacity-85 transition-opacity"
          >
            [ CHRONO<span className="text-[#22e5d4]">DEC</span> ]
          </Link>
        </div>

        <div className="relative my-auto px-3 sm:px-5 pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24">
          <div className="relative z-20 max-w-[820px] drop-shadow-[0_6px_26px_rgba(2,3,4,0.95)]">
            <p className="text-xs sm:text-sm text-white/65 tracking-wide mb-2">Who we work with</p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Built for businesses{" "}
              <span className="text-[#22e5d4]">of every size.</span>
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-6 lg:grid lg:grid-cols-12">
            <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

            <div className="lg:col-span-8 lg:px-5">
              <div className="pb-4 mb-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm sm:text-base lg:text-lg font-normal text-white/90 tracking-[-0.01em]">
                  From Sri Lankan start-ups to teams overseas
                </p>
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22e5d4]">
                  8 industries served
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                {CLIENT_TYPES.map((c) => (
                  <article
                    key={c.tag}
                    className="group relative rounded-md border border-white/15 bg-[#050a10]/58 backdrop-blur-md p-5 sm:p-6 transition-all duration-300 hover:border-[#22e5d4]/60 hover:bg-[#07111a]/75 shadow-[0_16px_40px_-16px_rgba(2,3,4,0.85)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-medium tracking-tight text-white leading-snug">
                          {c.title}
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-[13px] font-normal text-[#22e5d4]/90">{c.subtitle}</p>
                      </div>
                      <span className="text-[11px] font-mono text-white/40 group-hover:text-[#22e5d4] transition-colors shrink-0">
                        {c.tag}
                      </span>
                    </div>
                    <p className="mt-3.5 text-xs sm:text-[13px] text-white/70 leading-[1.6]">{c.description}</p>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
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
      </div>
    </section>
  );
}
