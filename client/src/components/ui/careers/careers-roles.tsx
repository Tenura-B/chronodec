"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { SITE } from "@/lib/site";

/**
 * Open positions. Edit this list as roles open and close; an empty list
 * shows the "no open roles" message.
 */
const ROLES: { title: string; team: string; type: string; location: string; summary: string }[] = [
  {
    title: "Frontend Developer (Next.js)",
    team: "Engineering",
    type: "Full-time",
    location: "Kandy / Hybrid",
    summary: "Build fast, polished web platforms with Next.js, React and TypeScript.",
  },
  {
    title: "Mobile App Developer",
    team: "Engineering",
    type: "Full-time",
    location: "Kandy / Hybrid",
    summary: "Ship native-grade iOS and Android apps for clients across industries.",
  },
  {
    title: "UI/UX Designer",
    team: "Design",
    type: "Full-time",
    location: "Kandy / Hybrid",
    summary: "Shape product experiences from research and flows to final interface.",
  },
  {
    title: "Digital Marketing Executive",
    team: "Growth",
    type: "Full-time",
    location: "Kandy",
    summary: "Run SEO, paid campaigns and content that turn traffic into pipeline.",
  },
  {
    title: "Software Engineering Intern",
    team: "Engineering",
    type: "Internship",
    location: "Kandy",
    summary: "Learn by shipping real features alongside our senior engineers.",
  },
];

function applyHref(role?: string) {
  const subject = role ? `Application: ${role}` : "General application";
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}

const ICONS = {
  team: "M8 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3 13.5c0-2.2 2.2-3.5 5-3.5s5 1.3 5 3.5",
  type: "M8 14A6 6 0 108 2a6 6 0 000 12zM8 5v3l2 1.5",
  location: "M8 14s-4.5-4-4.5-7.2a4.5 4.5 0 019 0C12.5 10 8 14 8 14zm0-5.6a1.6 1.6 0 100-3.2 1.6 1.6 0 000 3.2z",
};

function Meta({ icon, label }: { icon: keyof typeof ICONS; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-white/60">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#38d9d0]/80" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
      {label}
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export default function CareersRoles() {
  const teams = useMemo(() => ["All", ...Array.from(new Set(ROLES.map((r) => r.team)))], []);
  const [team, setTeam] = useState("All");
  const visible = team === "All" ? ROLES : ROLES.filter((r) => r.team === team);

  const hasRoles = ROLES.length > 0;

  return (
    <section
      id="open-roles"
      className="relative w-full bg-[#020304] text-white overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 scroll-mt-6"
    >
      <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* Header: title left, team filter right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/55 tracking-wide mb-2">
              Open Roles
              {hasRoles && (
                <span className="px-2 py-0.5 rounded-full bg-[#38d9d0]/12 border border-[#38d9d0]/30 text-[11px] font-mono text-[#38d9d0]">
                  {ROLES.length}
                </span>
              )}
            </p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] font-medium tracking-[-0.025em] leading-[1.08]">
              Find your <span className="text-[#38d9d0]">next role.</span>
            </h2>
          </div>

          {hasRoles && teams.length > 2 && (
            <div role="tablist" aria-label="Filter roles by team" className="flex flex-wrap gap-2">
              {teams.map((t) => {
                const active = t === team;
                const count = t === "All" ? ROLES.length : ROLES.filter((r) => r.team === t).length;
                return (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTeam(t)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-[12px] tracking-wide border transition-colors cursor-pointer ${
                      active
                        ? "bg-white text-black border-white"
                        : "bg-white/[0.03] text-white/75 border-white/15 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {t}
                    <span className={`text-[10.5px] font-mono ${active ? "text-black/50" : "text-white/40"}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {hasRoles ? (
          <ul className="mt-10 sm:mt-12 flex flex-col gap-3">
            {visible.map((role) => (
              <li key={role.title}>
                <a
                  href={applyHref(role.title)}
                  className="group flex items-center gap-5 sm:gap-6 rounded-[20px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 transition-all duration-300 hover:border-[#38d9d0]/45 hover:bg-white/[0.045]"
                >
                  <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl border border-[#38d9d0]/25 bg-[#38d9d0]/[0.07] text-[13px] font-mono text-[#38d9d0]">
                    {String(ROLES.indexOf(role) + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 min-w-0 lg:flex lg:items-center lg:gap-8">
                    <span className="block lg:flex-1 min-w-0">
                      <span className="block text-lg sm:text-[1.35rem] font-medium tracking-tight text-white group-hover:text-[#38d9d0] transition-colors">
                        {role.title}
                      </span>
                      <span className="mt-1 block text-[13px] text-white/55 leading-[1.6]">{role.summary}</span>
                    </span>
                    <span className="mt-3 lg:mt-0 flex flex-wrap gap-x-5 gap-y-1.5 lg:w-[360px] lg:shrink-0">
                      <Meta icon="team" label={role.team} />
                      <Meta icon="type" label={role.type} />
                      <Meta icon="location" label={role.location} />
                    </span>
                  </span>

                  {/* Animated arrow */}
                  <span className="relative shrink-0 w-11 h-11 rounded-full border border-white/20 bg-white/[0.04] overflow-hidden text-white transition-colors duration-300 group-hover:bg-white group-hover:border-white group-hover:text-black">
                    <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-6 group-hover:-translate-y-6">
                      <ArrowIcon />
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center -translate-x-6 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
                      <ArrowIcon />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          /* Empty state: keeps the section's shape when nothing is open */
          <div className="mt-10 sm:mt-12 rounded-[20px] border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 sm:py-16 flex flex-col items-center text-center">
            <span className="w-14 h-14 rounded-2xl border border-[#38d9d0]/25 bg-[#38d9d0]/[0.07] flex items-center justify-center">
              <EightPointStar className="w-6 h-6 text-[#38d9d0]" />
            </span>
            <h3 className="mt-5 text-xl sm:text-2xl font-medium tracking-tight">No open positions right now</h3>
            <p className="mt-2 max-w-[460px] text-sm text-white/60 leading-[1.7]">
              We&apos;re not actively hiring for a specific role at the moment, but we&apos;re always
              happy to meet talented people. Send us your CV and we&apos;ll keep you in mind.
            </p>
          </div>
        )}

        {/* General application, below the positions */}
        <div className="mt-6 rounded-[20px] border border-white/10 bg-[#06171c] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl border border-[#38d9d0]/25 bg-[#38d9d0]/[0.07]">
              <EightPointStar className="w-5 h-5 text-[#38d9d0]" />
            </span>
            <div>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                {hasRoles ? "Don\u2019t see your role?" : "Send a general application"}
              </h3>
              <p className="mt-1.5 max-w-[560px] text-sm text-white/60 leading-[1.7]">
                Send us your CV and portfolio. We&apos;re always looking for curious, talented
                people and will reach out when something opens up.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-stretch gap-[2px] shadow-xl">
              <a
                href={applyHref()}
                className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
              >
                Send Your CV
              </a>
              <a
                href={applyHref()}
                aria-label="Send Your CV"
                className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
              >
                <EightPointStar className="w-3.5 h-3.5 text-black" />
              </a>
            </div>
            <Link
              href="/contact"
              className="px-4 py-2.5 border border-white/25 hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
