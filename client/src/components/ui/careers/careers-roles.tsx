"use client";

import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { gmailWebHref, mailtoHref, openGmailApp } from "@/lib/gmail";
import { SITE } from "@/lib/site";

const applicationEmail = (position: string) => ({
  subject: `Application: ${position}`,
  body: `Hi Chronodec team,\n\nI'd like to apply for the ${position} role. My resume is attached.\n\nName:\nPhone / WhatsApp:\n\nThank you,\n`,
});

function ApplyButton({ position, showEmail = true }: { position: string; showEmail?: boolean }) {
  const draft = applicationEmail(position);
  return (
    <div className="flex flex-col items-start gap-2.5">
      <a
        href={gmailWebHref(draft)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (openGmailApp(draft)) e.preventDefault();
        }}
        aria-label={`Apply now: ${position}`}
        className="inline-flex items-center gap-3 px-6 py-3 bg-white text-black text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
      >
        Apply Now
        <EightPointStar className="w-3.5 h-3.5 text-black" />
      </a>
      {showEmail && (
        <p className="text-[12px] text-white/55 leading-[1.6]">
          Email your resume to{" "}
          <a href={mailtoHref(draft)} className="underline underline-offset-2 hover:text-white">
            {SITE.email}
          </a>
          . Remember to attach it before sending.
        </p>
      )}
    </div>
  );
}

interface Role {
  id: string;
  title: string;
  team: string;
  type: string;
  location: string;
  pay: string;
  summary: string;
}

/**
 * Open positions. Edit this list as roles open and close; an empty list
 * shows the "no open roles" message. Applicants apply by email.
 */
const ROLES: Role[] = [
  {
    id: "hotel-saas-sales",
    title: "Sales Partner: Hotel Management SaaS",
    team: "Sales",
    type: "Commission-based",
    location: "Remote / Sri Lanka",
    pay: "50% commission",
    summary:
      "Promote our hotel management software to hotels, villas and guesthouses, and earn 50% commission on every client you bring in.",
  },
];

const ICONS = {
  team: "M8 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3 13.5c0-2.2 2.2-3.5 5-3.5s5 1.3 5 3.5",
  type: "M8 14A6 6 0 108 2a6 6 0 000 12zM8 5v3l2 1.5",
  location: "M8 14s-4.5-4-4.5-7.2a4.5 4.5 0 019 0C12.5 10 8 14 8 14zm0-5.6a1.6 1.6 0 100-3.2 1.6 1.6 0 000 3.2z",
  pay: "M8 2v12M11 4.5H6.5a2 2 0 000 4h3a2 2 0 010 4H5",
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

export default function CareersRoles() {
  const hasRoles = ROLES.length > 0;

  return (
    <section
      id="open-roles"
      className="relative w-full bg-[#020304] text-white overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 scroll-mt-6"
    >
      <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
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

        {hasRoles ? (
          <ul className="mt-10 sm:mt-12 flex flex-col gap-3">
            {ROLES.map((role, idx) => (
              <li key={role.id} className="rounded-[20px] border border-white/10 bg-white/[0.025] p-5 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-10">
                  <div className="flex items-start gap-5 sm:gap-6 min-w-0">
                    <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl border border-[#38d9d0]/25 bg-[#38d9d0]/[0.07] text-[13px] font-mono text-[#38d9d0]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-[1.35rem] font-medium tracking-tight">{role.title}</h3>
                      <p className="mt-1 text-[13px] text-white/55 leading-[1.6]">{role.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                        <Meta icon="team" label={role.team} />
                        <Meta icon="type" label={role.type} />
                        <Meta icon="location" label={role.location} />
                        <Meta icon="pay" label={role.pay} />
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-[260px] shrink-0">
                    <ApplyButton position={role.title} />
                  </div>
                </div>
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
        <div className="mt-6 rounded-[20px] border border-white/10 bg-[#06171c] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <span className="hidden sm:flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl border border-[#38d9d0]/25 bg-[#38d9d0]/[0.07]">
                <EightPointStar className="w-5 h-5 text-[#38d9d0]" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                  {hasRoles ? "Don\u2019t see your role?" : "Send a general application"}
                </h3>
                <p className="mt-1.5 max-w-[560px] text-sm text-white/60 leading-[1.7]">
                  Tell us about yourself. We&apos;re always looking for curious, talented
                  people and will reach out when something opens up.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ApplyButton position="General application" showEmail={false} />
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 border border-white/25 hover:bg-white/10 hover:border-white/45 text-xs font-medium tracking-wide text-white/90 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
