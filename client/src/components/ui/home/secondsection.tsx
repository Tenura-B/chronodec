"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import PartnerLogoStrip from "@/components/ui/partner-logo-strip";

interface ServiceItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  accentGlow: string;
}

const LEFT_SERVICES: ServiceItem[] = [
  {
    id: "ai-solutions",
    index: "01",
    tag: "AI & Automation",
    title: "AI-Driven Solutions",
    shortTitle: "AI Solutions",
    description:
      "Deploy custom AI copilots, RAG knowledge pipelines, and intelligent workflow automation that eliminate manual bottlenecks and accelerate decision-making.",
    highlights: ["Custom AI Copilots", "Workflow Automation", "Predictive Intelligence"],
    image: "/images/service-ai.webp",
    imageAlt: "AI-Driven Solutions artwork",
    imagePosition: "object-[62%_64%]",
    accentGlow: "rgba(34, 229, 212, 0.28)",
  },
  {
    id: "web-development",
    index: "02",
    tag: "Engineering",
    title: "Web & Mobile App Development",
    shortTitle: "Web & Mobile",
    description:
      "Architect fast, secure, and scalable web platforms and native-grade mobile applications built for seamless performance and measurable conversion.",
    highlights: ["Next.js Web Apps", "iOS & Android", "Cloud-Native APIs"],
    image: "/images/service-web-mobile.webp",
    imageAlt: "Web and Mobile App Development artwork",
    imagePosition: "object-[52%_64%]",
    accentGlow: "rgba(56, 152, 255, 0.28)",
  },
];

const RIGHT_SERVICES: ServiceItem[] = [
  {
    id: "ecommerce-development",
    index: "03",
    tag: "Scale & Systems",
    title: "ERP & E-Commerce",
    shortTitle: "ERP & Commerce",
    description:
      "Unify digital storefronts with real-time ERP systems for synchronized inventory, automated order routing, multi-warehouse fulfillment, and live operations.",
    highlights: ["Real-Time Inventory", "Unified Storefronts", "Automated Fulfillment"],
    image: "/images/service-erp-ecommerce.webp",
    imageAlt: "ERP and E-Commerce artwork",
    imagePosition: "object-[50%_54%]",
    accentGlow: "rgba(110, 100, 255, 0.28)",
  },
  {
    id: "digital-marketing-seo",
    index: "04",
    tag: "Growth & Reach",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    description:
      "Execute data-backed technical SEO, high-intent PPC campaigns, and conversion optimization strategies that capture demand and compound pipeline ROI.",
    highlights: ["Technical SEO", "Performance PPC", "Conversion Telemetry"],
    image: "/images/service-marketing.webp",
    imageAlt: "Digital Marketing artwork",
    imagePosition: "object-[74%_44%]",
    accentGlow: "rgba(34, 229, 212, 0.28)",
  },
];

const FLUTED_CENTER_STYLE: React.CSSProperties = {
  backgroundColor: "#020304",
  backgroundImage: [
    "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 2px, rgba(0, 0, 0, 0.48) 2px, rgba(0, 0, 0, 0.48) 10px, rgba(34, 229, 212, 0.07) 10px, rgba(34, 229, 212, 0.07) 14px)",
    "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(34, 229, 212, 0.40) 0%, rgba(56, 152, 255, 0.24) 42%, rgba(110, 100, 255, 0.14) 66%, rgba(2, 3, 4, 0.96) 96%)",
    "linear-gradient(180deg, rgba(2, 3, 4, 0.35) 0%, rgba(2, 3, 4, 0.12) 45%, rgba(2, 3, 4, 0.88) 100%)",
  ].join(", "),
};

interface ServicePanelProps {
  service: ServiceItem;
  isExpanded: boolean;
  onActivate: () => void;
}

function ServicePanel({ service, isExpanded, onActivate }: ServicePanelProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      className={`group relative overflow-hidden rounded-2xl border bg-[#020304] cursor-pointer outline-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#22e5d4] ${
        isExpanded
          ? "h-[350px] sm:h-[370px] lg:h-full lg:flex-[2.7] border-[#22e5d4]/75 shadow-[0_22px_50px_-18px_rgba(2,3,4,0.55)]"
          : "h-[92px] sm:h-[104px] lg:h-full lg:flex-[0.82] border-zinc-900/15 hover:border-[#22e5d4]/50 shadow-[0_14px_34px_-18px_rgba(2,3,4,0.35)]"
      }`}
    >
      {/* Background Artwork */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${service.imagePosition} transition-all duration-700 ease-out ${
          isExpanded ? "scale-105 opacity-75" : "scale-100 opacity-55"
        }`}
      />

      {/* Atmospheric Chronodeck Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundImage: `radial-gradient(circle at 75% 22%, ${service.accentGlow} 0%, transparent 58%), linear-gradient(180deg, rgba(2,3,4,0.45) 0%, rgba(2,3,4,0.32) 38%, rgba(2,3,4,0.92) 100%)`,
        }}
      />

      {/* Collapsed State Content */}
      <div
        className={`absolute inset-0 z-10 p-4 sm:p-5 flex lg:flex-col items-center lg:items-start justify-between transition-all duration-300 ${
          isExpanded ? "opacity-0 pointer-events-none scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="flex items-center gap-2.5 lg:w-full lg:justify-between">
          <span className="text-[11px] font-mono tracking-[0.14em] text-[#22e5d4]">
            {service.index}
          </span>
          <span className="hidden lg:inline-flex w-6 h-6 rounded-full border border-white/20 bg-white/[0.05] items-center justify-center text-white/75 text-xs">
            +
          </span>
        </div>

        <div className="flex-1 lg:flex-none px-3 lg:px-0 min-w-0">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#22e5d4]/80 mb-0.5 lg:hidden">
            {service.tag}
          </p>
          <h3 className="text-sm sm:text-[15px] font-medium tracking-tight text-white/95 truncate lg:whitespace-normal lg:leading-snug">
            {service.shortTitle}
          </h3>
        </div>

        <span className="lg:hidden inline-flex w-7 h-7 shrink-0 rounded-full border border-white/20 bg-white/[0.06] items-center justify-center text-[#22e5d4] text-sm">
          +
        </span>
      </div>

      {/* Expanded Detailed State Content */}
      <div
        className={`relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between transition-all duration-500 ${
          isExpanded
            ? "opacity-100 translate-y-0 delay-75"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="min-w-0 lg:min-w-[290px]">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#22e5d4]/35 bg-[#04090e]/75 backdrop-blur-sm text-[10px] font-medium uppercase tracking-[0.14em] text-[#22e5d4]">
              <span>{service.index}</span>
              <span className="w-1 h-1 rounded-full bg-[#22e5d4]" />
              <span>{service.tag}</span>
            </span>

            <EightPointStar className="w-4 h-4 text-[#22e5d4]/85 shrink-0" />
          </div>

          <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl xl:text-[1.7rem] font-medium tracking-[-0.02em] text-white leading-tight">
            {service.title}
          </h3>

          <div aria-hidden="true" className="mt-3 w-10 h-[2px] bg-[#22e5d4]" />

          <p className="mt-3.5 text-xs sm:text-[13.5px] xl:text-sm text-white/80 leading-[1.6] max-w-[380px]">
            {service.description}
          </p>
        </div>

        <div className="min-w-0 lg:min-w-[290px] pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {service.highlights.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md bg-white/[0.07] border border-white/10 text-[10.5px] text-white/85 tracking-wide"
              >
                {item}
              </span>
            ))}
          </div>

          <Link
            href={`/services/${service.id}`}
            aria-label={`${service.title} details`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#22e5d4] hover:text-white transition-colors shrink-0"
          >
            <span>Details</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

interface CenterContainerProps {
  isExpanded: boolean;
  onActivate: () => void;
}

function CenterContainer({ isExpanded, onActivate }: CenterContainerProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      style={FLUTED_CENTER_STYLE}
      className={`group relative overflow-hidden rounded-2xl border cursor-pointer outline-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#22e5d4] ${
        isExpanded
          ? "h-[360px] sm:h-[380px] lg:h-full lg:flex-[2.55] border-[#22e5d4]/70 shadow-[0_24px_60px_-20px_rgba(14,78,96,0.55)]"
          : "h-[88px] sm:h-[98px] lg:h-full lg:flex-[0.65] border-[#1a8280]/50 shadow-[0_14px_34px_-18px_rgba(2,3,4,0.45)]"
      }`}
    >
      {/* Collapsed Spine Label (shown only while a side service is hovered) */}
      <div
        className={`absolute inset-0 z-10 p-4 sm:p-5 flex lg:flex-col items-center justify-between transition-all duration-300 ${
          isExpanded ? "opacity-0 pointer-events-none scale-95" : "opacity-100 scale-100"
        }`}
      >
        <EightPointStar className="w-5 h-5 text-[#22e5d4] shrink-0" />
        <span className="text-xs font-medium tracking-[0.22em] uppercase text-white/85 lg:[writing-mode:vertical-rl] lg:rotate-180">
          Chronodeck
        </span>
        <span className="text-[10px] font-mono text-[#22e5d4]/80">04</span>
      </div>

      {/* Default Expanded Showcase */}
      <div
        className={`relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 ${
          isExpanded
            ? "opacity-100 translate-y-0 delay-75"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 text-white">
            <EightPointStar className="w-5 h-5 text-[#22e5d4]" />
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-white/90">
              Chronodeck Core
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-full border border-[#22e5d4]/35 bg-[#020304]/60 text-[10px] font-mono uppercase tracking-[0.14em] text-[#22e5d4]">
            4 Core Services
          </span>
        </div>

        <div className="min-w-0 lg:min-w-[280px] my-auto py-4">
          <h3 className="text-2xl sm:text-[1.75rem] xl:text-[2rem] font-normal tracking-[-0.02em] text-white leading-[1.16] max-w-[330px]">
            Intelligent Systems Built to Scale
          </h3>
          <div aria-hidden="true" className="mt-3.5 w-10 h-[2px] bg-[#22e5d4]" />
          <p className="mt-4 text-xs sm:text-[13.5px] xl:text-sm text-white/75 leading-[1.65] max-w-[340px]">
            From AI automation and custom applications to unified ERP and growth marketing — hover any service beside this panel to inspect it in detail.
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/15">
          <span className="text-[11px] font-medium tracking-wide text-white/85">
            Build with Chronodeck
          </span>
          <span className="text-[11px] font-mono text-[#22e5d4]">
            100+ Delivered
          </span>
        </div>
      </div>
    </article>
  );
}

// Scroll-driven word fill, matching the About page services statement.
const STATEMENT: { text: string; accent?: boolean }[] = [
  { text: "We build intelligent digital systems to help ambitious" },
  { text: "brands scale and lead their industries.", accent: true },
];

const STATEMENT_WORDS = STATEMENT.flatMap((part) =>
  part.text.split(" ").map((w) => ({ w, accent: !!part.accent })),
);

type RGB = [number, number, number];
const WORD_BASE: RGB = [212, 212, 216]; // zinc-300
const WORD_DARK: RGB = [9, 9, 11]; // zinc-950
const WORD_TEAL: RGB = [26, 130, 128]; // #1a8280

function mixColor(a: RGB, b: RGB, t: number) {
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
}

function ScrollRevealHeading() {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = heading.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.55;
      const raw = (start - rect.top) / (start - end + rect.height);
      const p = reduce ? 1 : Math.min(1, Math.max(0, raw));
      const n = STATEMENT_WORDS.length;
      STATEMENT_WORDS.forEach((word, i) => {
        const el = wordRefs.current[i];
        if (!el) return;
        const t = Math.min(1, Math.max(0, p * (n + 2) - i));
        el.style.color = mixColor(WORD_BASE, word.accent ? WORD_TEAL : WORD_DARK, t);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h2
      ref={headingRef}
      className="max-w-[800px] xl:max-w-[900px] text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem] xl:text-[3.55rem] font-normal tracking-[-0.03em] leading-[1.12]"
    >
      {STATEMENT_WORDS.map((word, i) => (
        <React.Fragment key={i}>
          <span
            ref={(el) => {
              wordRefs.current[i] = el;
            }}
            style={{ color: mixColor(WORD_BASE, WORD_BASE, 0) }}
          >
            {word.w}
          </span>{" "}
        </React.Fragment>
      ))}
    </h2>
  );
}

export default function SecondSection() {
  const [activeId, setActiveId] = useState<string>("center");

  return (
    <section
      id="about"
      className="relative w-full bg-white text-zinc-950 overflow-hidden"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      {/* --- Top Client & Partner Logo Strip (shared component) --- */}
      <PartnerLogoStrip theme="light" />

      {/* --- Middle Editorial Statement & Studio Link --- */}
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <ScrollRevealHeading />

          <div className="inline-flex items-stretch gap-[2px] self-start lg:self-end shadow-xl shrink-0">
            <Link
              href="/about"
              className="px-5 py-2.5 bg-[#020304] text-white text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-900 transition-colors"
            >
              About The Studio
            </Link>
            <Link
              href="/about"
              aria-label="About The Studio"
              className="w-10 bg-[#020304] text-[#22e5d4] flex items-center justify-center hover:bg-zinc-900 transition-colors"
            >
              <EightPointStar className="w-3.5 h-3.5 text-[#22e5d4]" />
            </Link>
          </div>
        </div>
      </div>

      {/* --- Center Container + 4 Side Services (Hover to Expand on White BG) --- */}
      <div
        id="services"
        className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 pb-14 sm:pb-20 lg:pb-24"
      >
        <div
          onMouseLeave={() => setActiveId("center")}
          className="flex flex-col lg:flex-row lg:items-stretch gap-3 sm:gap-3.5 lg:h-[460px] xl:h-[510px]"
        >
          {LEFT_SERVICES.map((service) => (
            <ServicePanel
              key={service.id}
              service={service}
              isExpanded={activeId === service.id}
              onActivate={() => setActiveId(service.id)}
            />
          ))}

          <CenterContainer
            isExpanded={activeId === "center"}
            onActivate={() => setActiveId("center")}
          />

          {RIGHT_SERVICES.map((service) => (
            <ServicePanel
              key={service.id}
              service={service}
              isExpanded={activeId === service.id}
              onActivate={() => setActiveId(service.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
