import React from "react";
import type { ServicePage } from "@/lib/service-pages";
import type { ServiceDetail } from "@/lib/service-details";
import { CONTAINER } from "@/components/ui/services/services-shared";
import {
  GLOW,
  OrbitIcon,
  ChipIcon,
  StripedSphereIcon,
  PrismIcon,
  LayersIcon,
  CursorGridIcon,
} from "@/components/ui/glow-icons";

const ICONS = [StripedSphereIcon, CursorGridIcon, OrbitIcon, PrismIcon, LayersIcon, ChipIcon];
// Wide / narrow, then narrow / wide, repeating (like the reference bento grid).
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ServiceHelp({ service, detail }: { service: ServicePage; detail: ServiceDetail }) {
  return (
    <section className="w-full bg-[#020304] text-white py-16 sm:py-20 lg:py-28">
      <div className={CONTAINER}>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#38d9d0]">What we do</p>
        <h2 className="mt-4 max-w-[900px] text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] font-medium tracking-[-0.03em] leading-[1.05]">
          How our {service.label.toLowerCase()} <span className="text-[#38d9d0]">can help</span>
        </h2>
        <p className="mt-4 max-w-[640px] text-sm sm:text-[15px] leading-[1.65] text-white/65">{service.description}</p>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
          {detail.help.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-[14px] border border-white/[0.06] bg-[#06121a] p-6 sm:p-8 min-h-[240px] sm:min-h-[280px] flex flex-col justify-between transition-colors hover:border-[#38d9d0]/35 ${SPANS[i % SPANS.length]}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -left-10 w-56 h-56 rounded-full bg-[#1a8280]/15 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-start justify-between">
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 sm:w-20 sm:h-20 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
                    style={{ filter: GLOW }}
                  >
                    <Icon />
                  </div>
                  <span className="text-[11px] font-mono text-white/35 group-hover:text-[#38d9d0] transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative mt-10">
                  <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-2 max-w-[440px] text-[13px] sm:text-sm leading-[1.6] text-white/70">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
