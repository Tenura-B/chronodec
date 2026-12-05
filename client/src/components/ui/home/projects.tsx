import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";

interface ProjectBentoImage {
  id: string;
  src: string;
  alt: string;
  gridClass: string;
  fitClass?: string;
  title: string;
  description: string;
}

const PROJECT_IMAGES: ProjectBentoImage[] = [
  {
    id: "pro-1",
    src: "/images/projects/dashboard.webp",
    alt: "Dashboard UI design",
    gridClass: "lg:col-start-1 lg:row-start-1 lg:row-span-2 min-h-[260px] lg:min-h-0",
    fitClass: "!h-auto min-h-full object-cover object-top",
    title: "Dashboard UI",
    description:
      "Clean, data-rich dashboards that turn complex metrics into clear, actionable insight.",
  },
  {
    id: "pro-23",
    src: "/images/projects/topimage.webp",
    alt: "Digital marketing website design",
    gridClass: "lg:col-start-2 lg:row-start-1 lg:row-span-1 min-h-[220px] lg:min-h-0",
    title: "Digital Marketing Website",
    description: "Conversion-focused sites built to grow reach and leads.",
  },
  {
    id: "pro-2",
    src: "/images/projects/rightimage1.webp",
    alt: "E-commerce website design",
    gridClass: "lg:col-start-3 lg:row-start-1 lg:row-span-2 min-h-[260px] lg:min-h-0",
    fitClass: "!h-auto min-h-full object-cover object-top",
    title: "E-commerce Website",
    description:
      "Fast, polished online stores with smooth shopping and checkout experiences that drive sales.",
  },
  {
    id: "mobile-2",
    src: "/images/projects/wimtai.webp",
    alt: "AI automation interface",
    gridClass: "lg:col-start-1 lg:row-start-3 lg:row-span-1 min-h-[300px] lg:min-h-0",
    title: "AI Automation",
    description:
      "Intelligent workflows and assistants that take repetitive work off your team's plate.",
  },
  {
    id: "mobile-alt",
    src: "/images/projects/mobilenew.webp",
    alt: "Mobile app design",
    gridClass: "lg:col-start-3 lg:row-start-3 lg:row-span-1 min-h-[300px] lg:min-h-0",
    title: "Mobile App Design",
    description:
      "Intuitive, beautiful app experiences designed for iOS and Android.",
  },
];

const SECONDARY_METRICS = [
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Happy Clients" },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full bg-white text-zinc-950 overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* --- Section Header --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 sm:pb-12">
          <div className="max-w-[740px]">
            <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">
              A Glimpse of Our Craft
            </p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
              Interfaces Designed for{" "}
              <span className="text-[#1a8280]">Real-World Results.</span>
            </h2>
          </div>

          <div className="inline-flex items-stretch gap-[2px] self-start lg:self-end shadow-xl">
            <Link
              href="/about"
              className="px-5 py-2.5 bg-[#020304] text-white text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-900 transition-colors"
            >
              View All Projects
            </Link>
            <Link
              href="/about"
              aria-label="View All Projects"
              className="w-10 bg-[#020304] text-[#22e5d4] flex items-center justify-center hover:bg-zinc-900 transition-colors"
            >
              <EightPointStar className="w-3.5 h-3.5 text-[#22e5d4]" />
            </Link>
          </div>
        </div>

        {/* --- 3x3 Bento Grid: 5 Project Images Surrounding Center Metric Container --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_1.15fr] lg:grid-rows-[200px_200px_330px] xl:grid-rows-[220px_220px_390px] gap-4 sm:gap-5">
          {PROJECT_IMAGES.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-[22px] border border-[#1a8280]/30 bg-[#03070b] shadow-[0_24px_60px_-24px_rgba(2,3,4,0.35)] ${item.gridClass}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {item.src && <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`w-full h-full ${item.fitClass ?? "object-cover object-center"} transition-transform duration-500 group-hover:scale-[1.03]`}
              />}

              {/* Bottom-to-Up Progressive Blur */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] backdrop-blur-lg bg-gradient-to-t from-[#020304]/90 via-[#020304]/45 to-transparent"
                style={{
                  maskImage:
                    "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, black 0%, black 40%, rgba(0,0,0,0.6) 70%, transparent 100%)",
                }}
              />

              {/* Title & Description */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-white leading-tight">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-[1.55] text-white/75 max-w-[420px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

          {/* --- Center Metric Container --- */}
          <article className="order-first lg:order-none md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:row-span-2 relative overflow-hidden rounded-[22px] border border-[#1a8280]/45 bg-[#03070b] text-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_28px_70px_-24px_rgba(2,3,4,0.5)] min-h-[320px] lg:min-h-0">
            {/* Chronodeck Teal -> Blue -> Violet Top Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: [
                  "radial-gradient(ellipse 85% 70% at 50% -10%, rgba(34, 229, 212, 0.34) 0%, rgba(56, 152, 255, 0.24) 38%, rgba(110, 100, 255, 0.14) 64%, transparent 86%)",
                  "linear-gradient(180deg, rgba(5, 19, 28, 0.6) 0%, rgba(2, 3, 4, 0.96) 88%)",
                ].join(", "),
              }}
            />

            {/* Luminous Top Edge Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22e5d4]/60 to-transparent"
            />

            {/* Subtle Micro Dot Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.28) 0.75px, transparent 0.75px)",
                backgroundSize: "18px 18px",
                maskImage: "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 70%)",
                WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 70%)",
              }}
            />

            {/* Top Tag */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#22e5d4]/45 bg-[#22e5d4]/12 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#22e5d4]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22e5d4]" />
                <span>Verified Impact</span>
              </span>
              <EightPointStar className="w-4 h-4 text-[#22e5d4]" />
            </div>

            {/* Hero Center Metric */}
            <div className="relative z-10 my-auto py-4 text-center">
              <div className="text-5xl sm:text-6xl xl:text-[4.25rem] font-medium tracking-[-0.04em] leading-none bg-gradient-to-b from-white via-white to-[#22e5d4] bg-clip-text text-transparent">
                100+
              </div>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-white/90 tracking-tight">
                Digital &amp; Software Solutions Delivered
              </p>
              <p className="mt-1 text-xs text-white/55">
                Across AI, SaaS, Web, Mobile &amp; ERP
              </p>
            </div>

            {/* Bottom Secondary Metrics */}
            <div className="relative z-10 grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
              {SECONDARY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center"
                >
                  <div className="text-lg sm:text-xl font-medium text-white leading-none">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-[10px] tracking-wide text-white/55">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
