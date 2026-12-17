import React from "react";
import { CONTAINER } from "./services-shared";
import { GLOW, OrbitIcon, ChipIcon, StripedSphereIcon, PrismIcon } from "@/components/ui/glow-icons";

const CARDS = [
  { title: "Built around your business", text: "No templates. Every site, app and system is designed for how you actually work.", Icon: OrbitIcon, span: "lg:col-span-7" },
  { title: "AI-first thinking", text: "Automation and smart features where they save real time and money.", Icon: ChipIcon, span: "lg:col-span-5" },
  { title: "One team, start to finish", text: "Design, development and marketing under one roof, so nothing gets lost.", Icon: StripedSphereIcon, span: "lg:col-span-5" },
  { title: "Growth you can measure", text: "Clear tracking and monthly reports that show what your investment returns.", Icon: PrismIcon, span: "lg:col-span-7" },
];

export default function WhyChronodec() {
  return (
    <section className="w-full bg-[#020304] text-white py-14 sm:py-20 lg:py-24">
      <div className={CONTAINER}>
        <h2 className="max-w-[900px] text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] font-medium tracking-[-0.03em] leading-[1.05]">
          A partner that builds for <span className="text-[#38d9d0]">results, not just launches.</span>
        </h2>
        <p className="mt-4 max-w-[640px] text-sm sm:text-[15px] leading-[1.65] text-white/65">
          We create digital products that help Sri Lankan and international
          businesses stand out, run smoother and grow faster.
        </p>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
          {CARDS.map(({ title, text, Icon, span }) => (
            <article
              key={title}
              className={`group relative overflow-hidden rounded-[14px] border border-white/[0.06] bg-[#06121a] p-6 sm:p-8 min-h-[240px] sm:min-h-[280px] flex flex-col justify-between transition-colors hover:border-[#38d9d0]/35 ${span}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 w-56 h-56 rounded-full bg-[#1a8280]/15 blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="relative w-20 h-20 sm:w-24 sm:h-24 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
                style={{ filter: GLOW }}
              >
                <Icon />
              </div>
              <div className="relative mt-10">
                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.015em]">{title}</h3>
                <p className="mt-2 max-w-[420px] text-[13px] sm:text-sm leading-[1.6] text-white/70">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
