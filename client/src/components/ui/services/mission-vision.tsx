import React from "react";
import CountUp from "@/components/ui/count-up";

// Same green brand gradient as the FAQ cards, testimonials CTA and contact card.
const BRAND_GRADIENT =
  "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(145deg, #0f8a6e 0%, #065a54 45%, #02272c 100%)";

const BLOCKS = [
  {
    tag: "Our Mission",
    title: "Empowering businesses with intelligent digital products.",
    paragraphs: [
      "From AI automation and custom software to web and mobile apps, we remove busywork and unlock measurable growth.",
      "Strategy, thoughtful design and solid engineering come together so every solution scales with the people who use it.",
    ],
    points: ["AI-first thinking", "Design that converts", "Built to scale"],
  },
  {
    tag: "Our Vision",
    title: "The most trusted technology partner for ambitious brands.",
    paragraphs: [
      "We see a future where every business, large or small, uses AI and modern software to lead its industry.",
      "Technology that feels effortless, products that adapt to people, and growth that comes from great craft.",
    ],
    points: ["Long-term partnership", "Effortless technology", "Growth through craft"],
  },
];

const STATS = [
  { value: "100+", label: "Projects delivered" },
  { value: "50+", label: "Happy clients" },
  { value: "98%", label: "Positive reviews" },
  { value: "5+", label: "Years in business" },
];

function MissionCard({ block }: { block: (typeof BLOCKS)[number] }) {
  return (
    <article
      className="group relative overflow-hidden rounded-[28px] border border-[#02272c]/40 p-6 sm:p-7 flex flex-col text-white shadow-[0_24px_60px_-28px_rgba(2,39,44,0.7)]"
      style={{ backgroundImage: BRAND_GRADIENT }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 10% 0%, rgba(255, 255, 255, 0.14) 0%, transparent 60%)",
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[10.5px] uppercase tracking-[0.16em] text-white">
          {block.tag}
        </span>
        <span
          aria-hidden="true"
          className="relative w-11 h-11 rounded-full p-[1px] bg-gradient-to-br from-white/70 via-white/15 to-[#22e5d4]/60 shadow-[0_10px_30px_-8px_rgba(34,229,212,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        >
          <span className="relative flex w-full h-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-white to-[#d9f7f3] text-[#065a54] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-6px_12px_rgba(6,90,84,0.12)]">
            <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-6 group-hover:-translate-y-6">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </span>
            <span className="absolute inset-0 flex items-center justify-center -translate-x-6 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </span>
          </span>
        </span>
      </div>

      <h2 className="relative mt-7 text-[1.6rem] sm:text-[1.85rem] font-medium tracking-[-0.02em] leading-[1.15]">
        {block.title}
      </h2>

      <div className="relative mt-5 space-y-3.5">
        {block.paragraphs.map((text) => (
          <p key={text} className="text-[15px] sm:text-base leading-[1.65] text-white/80">
            {text}
          </p>
        ))}
      </div>

      <ul className="relative mt-auto pt-7 flex flex-wrap gap-2">
        {block.points.map((pt) => (
          <li
            key={pt}
            className="px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 text-[12.5px] text-white"
          >
            {pt}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function MissionVision() {
  return (
    <section
      className="relative w-full bg-white text-zinc-950 overflow-hidden pt-14 pb-6 sm:pt-20 sm:pb-8 lg:pt-24 lg:pb-10"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_0.8fr_1fr] gap-4 lg:gap-5 md:min-h-[480px]">
          <MissionCard block={BLOCKS[0]} />

          {/* Centre image card */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#0fa89a]/25 min-h-[360px] bg-zinc-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/officee222.webp"
              alt="The Chronodeck office"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[50%_40%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[34%] backdrop-blur-md bg-gradient-to-t from-[#02272c]/85 via-[#02272c]/35 to-transparent [mask-image:linear-gradient(to_top,black_50%,transparent)] [-webkit-mask-image:linear-gradient(to_top,black_50%,transparent)]"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white overflow-hidden ring-1 ring-white/40 flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/chronolgo.png"
                  alt=""
                  className="w-full h-full object-contain scale-[1.6]"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-white leading-tight">Chronodec IT</p>
                <p className="text-xs text-white/75">Intelligent systems built to scale.</p>
              </div>
            </div>
          </div>

          <MissionCard block={BLOCKS[1]} />
        </div>

        {/* Proven success story */}
        <div className="mt-20 sm:mt-28 text-center">
          <h3 className="text-[1.9rem] sm:text-[2.6rem] font-medium tracking-[-0.02em] leading-[1.1] text-zinc-400">
            Our proven
            <br />
            success story
          </h3>

          <dl className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-y-8">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-4 ${i > 0 ? "sm:border-l sm:border-zinc-200" : ""}`}
              >
                <dd className="text-[1.9rem] sm:text-[2.3rem] font-medium tracking-tight text-[#1a8280]">
                  <CountUp value={stat.value} delay={i * 150} />
                </dd>
                <dt className="mt-1 text-xs sm:text-[13px] text-zinc-500">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
