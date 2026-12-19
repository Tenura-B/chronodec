"use client";

import React, { useEffect, useState } from "react";

/**
 * What the team says about working here. Placeholder quotes: replace them with
 * real words (and names, with permission) from the team. Put a photo path in
 * `photo` (e.g. /images/team/name.jpg) to show it; empty shows a placeholder avatar.
 */
const VOICES = [
  {
    name: "Kalhara Lakshitha",
    role: "Full-Stack Developer",
    quote: "I shipped a real client feature in my first month. The team trusts you early and backs you up.",
    photo: "",
  },
  {
    name: "Tenura Wijesooriya",
    role: "Full-Stack Developer",
    quote: "Web, mobile and AI work in the same quarter. I learn something new every week.",
    photo: "",
  },
  {
    name: "Thashila",
    role: "UI/UX Designer",
    quote: "Design has a real seat at the table here. Every project starts with the people who will use it.",
    photo: "",
  },
  {
    name: "Jesica Perera",
    role: "HR Executive",
    quote: "We care about how people grow, not just what they ship. Balance and support come first.",
    photo: "",
  },
]

const INTERVAL_MS = 5000;

/** Background: the main studio photo from the About page hero. */
const BACKGROUND = { src: "/images/projects/chronooff.webp", alt: "The Chronodec team at the studio" };

export default function TeamVoices() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const voice = index % VOICES.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BACKGROUND.src}
        alt={BACKGROUND.alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#020304]/70 via-transparent to-transparent" />
    <div
      className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 z-10 rounded-2xl border border-white/15 bg-[#020304]/55 backdrop-blur-md p-4 sm:p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="What our team says"
    >
      <div className="grid">
        {VOICES.map((v, i) => (
          <figure
            key={v.name}
            aria-hidden={i !== voice}
            className={`[grid-area:1/1] transition-all duration-500 ${
              i === voice ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
            }`}
          >
            <blockquote className="text-[13px] sm:text-sm leading-[1.6] text-white/90">
              &ldquo;{v.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-3.5 flex items-center gap-3">
              {v.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.photo} alt="" className="w-10 h-10 shrink-0 rounded-full object-cover ring-2 ring-[#38d9d0]/60" />
              ) : (
                <span
                  aria-hidden="true"
                  className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center ring-2 ring-[#38d9d0]/60"
                  style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white/85">
                    <circle cx="12" cy="8.5" r="3.8" />
                    <path d="M4.5 20c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6z" />
                  </svg>
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-[13px] sm:text-sm font-medium text-white">{v.name}</span>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#38d9d0]">{v.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-3.5 flex items-center gap-1.5">
        {VOICES.map((v, i) => (
          <button
            key={v.name}
            type="button"
            onClick={() => setIndex(index - voice + i)}
            aria-label={`Show quote ${i + 1}`}
            aria-current={i === voice}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === voice ? "w-6 bg-[#38d9d0]" : "w-1.5 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
    </>
  );
}
