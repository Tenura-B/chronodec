import React from "react";

/** Shared styling for the /services page sections. */
export const BRAND_GRADIENT =
  "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(145deg, #0f8a6e 0%, #065a54 45%, #02272c 100%)";

export const CONTAINER = "w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16";

export function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10.5px] uppercase tracking-[0.16em] border ${
        dark ? "bg-white/10 border-white/20 text-white" : "bg-[#1a8280]/8 border-[#1a8280]/25 text-[#1a8280]"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-[#38d9d0]" : "bg-[#1a8280]"}`} />
      {children}
    </span>
  );
}
