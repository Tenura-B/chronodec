"use client";

import React, { useState } from "react";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { SITE } from "@/lib/site";
import { SocialLinks } from "@/components/ui/social-links";
import { sendContact } from "@/app/actions/contact";

const INTERESTS = [
  "Web Design",
  "Web Development",
  "Mobile App",
  "AI Solutions",
  "AI Agents & Automation",
  "ERP Software",
  "E-Commerce",
  "Digital Marketing & SEO",
];

const FIELD =
  "w-full bg-transparent border-b border-white/25 focus:border-[#38d9d0] outline-none py-2.5 text-sm text-white placeholder:text-white/45 transition-colors";

export default function ContactSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const toggle = (item: string) =>
    setSelected((cur) => (cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]));

  return (
    <section
      className="relative w-full bg-[#020304] text-white pt-4 pb-20 sm:pb-24 lg:pb-28"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] overflow-hidden rounded-[28px] border border-[#1a8280]/30">
          {/* ---------- Left: person + headline ---------- */}
          <div className="relative overflow-hidden flex flex-col justify-between gap-12 p-6 sm:p-8 lg:p-10 min-h-[480px] lg:min-h-[640px] text-white bg-[#02272c]">
            {/* Office photo (same as the About page hero) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/chronooff.webp"
              alt="Inside the Chronodec IT studio"
              className="absolute inset-0 w-full h-full max-w-none object-cover object-[60%_55%] scale-[1.14] origin-[90%_55%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(2, 39, 44, 0.55) 0%, rgba(2, 39, 44, 0.25) 38%, rgba(2, 25, 29, 0.88) 100%)",
              }}
            />

            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center" aria-hidden="true">
                  {["TB", "KL"].map((initials, i) => (
                    <span
                      key={initials}
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-base font-medium text-white ring-2 ring-white/70 ${
                        i > 0 ? "-ml-3" : ""
                      }`}
                      style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm font-medium text-white">Tenura Bandara and Kalhara Lakshitha -</p>
                <p className="text-sm text-white/75 max-w-[240px] leading-snug">
                  Project Coordinators, can guide your project&apos;s initial steps.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Dual-split primary button (same as the home hero) */}
                <div className="inline-flex items-stretch gap-[2px] shadow-xl">
                  <a
                    href="#contact-form"
                    className="px-5 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
                  >
                    Contact
                  </a>
                  <a
                    href="#contact-form"
                    aria-label="Contact"
                    className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
                  >
                    <EightPointStar className="w-3.5 h-3.5 text-black" />
                  </a>
                </div>

                {/* Outlined secondary button with icon (same as the home hero) */}
                <a
                  href="#contact-form"
                  className="flex items-center gap-2.5 px-4 py-2.5 border border-white/35 bg-black/20 backdrop-blur-sm hover:bg-white/10 hover:border-white/60 text-[11px] sm:text-xs tracking-wide text-white transition-colors"
                >
                  <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-white/85" aria-hidden="true">
                    <path d="M2.5 1.8v8.4L10 6z" />
                  </svg>
                  <span>Request Quotation</span>
                </a>
              </div>
            </div>

            <div className="relative">
              <h2 className="text-[2.4rem] sm:text-[3.4rem] lg:text-[4rem] font-normal tracking-[-0.03em] leading-[1.06] text-white">
                Every project
                <br />
                <span className="text-[#38d9d0]">starts with a plan.</span>
              </h2>

              <SocialLinks className="mt-8" />

              <address className="mt-6 not-italic text-sm leading-relaxed text-white/80 space-y-1">
                <p>{SITE.fullAddress}</p>
                <p>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    WhatsApp {SITE.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </p>
              </address>
            </div>
          </div>

          {/* ---------- Right: form ---------- */}
          <div
            id="contact-form"
            className="relative p-6 sm:p-8 lg:p-10 bg-[#050b0e]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 70% 50% at 100% 0%, rgba(15, 138, 110, 0.28) 0%, transparent 65%)",
            }}
          >
            <h3 className="text-[1.9rem] sm:text-[2.3rem] font-normal tracking-[-0.02em] leading-[1.12]">
              <span className="text-white/45">What services</span>
              <br />
              we can support
              <br />
              you with?
            </h3>

            {sent ? (
              <div className="mt-10 rounded-2xl border border-[#38d9d0]/40 bg-[#043b3a]/50 p-6">
                <p className="text-lg font-medium text-white">Thanks, we got your message.</p>
                <p className="mt-2 text-sm text-white/70">
                  Our team will get back to you shortly to talk about your project.
                </p>
              </div>
            ) : (
              <form
                className="mt-8"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSending(true);
                  setError("");
                  const data = new FormData(e.currentTarget);
                  data.set("interests", selected.join(", "));
                  data.set("source", "Contact page");
                  const res = await sendContact(data);
                  setSending(false);
                  if (res?.ok) setSent(true);
                  else setError(res?.error ?? "Something went wrong. Please try again.");
                }}
              >
                {/* Honeypot for bots, hidden from people */}
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <p className="text-xs text-white/60">I&apos;m interested in</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INTERESTS.map((item) => {
                    const on = selected.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(item)}
                        className={`px-3.5 py-1.5 rounded-md border text-xs cursor-pointer transition-colors ${
                          on
                            ? "border-[#38d9d0] bg-[#043b3a] text-white"
                            : "border-white/30 text-white/85 hover:border-white/60"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 space-y-5">
                  <input className={FIELD} name="name" placeholder="Your Name" required autoComplete="name" />
                  <input className={FIELD} name="email" type="email" placeholder="E-mail" required autoComplete="email" />
                  <input className={FIELD} name="phone" type="tel" placeholder="Phone" autoComplete="tel" />
                  <textarea className={`${FIELD} min-h-[88px] resize-none`} name="message" placeholder="Message" rows={3} />
                </div>

                {/* Dual-split submit button (same as the home hero) */}
                <div className="mt-8 flex items-stretch gap-[2px] shadow-xl">
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex-1 px-6 py-3 bg-white text-black text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                  >
                    {sending ? "Sending…" : "Submit"}
                  </button>
                  <button
                    type="submit"
                    aria-label="Submit"
                    disabled={sending}
                    className="w-12 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <EightPointStar className="w-3.5 h-3.5 text-black" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-4 text-sm text-red-300">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
