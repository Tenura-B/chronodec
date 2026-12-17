import React from "react";
import type { ServiceDetail } from "@/lib/service-details";
import { CONTAINER } from "@/components/ui/services/services-shared";

/** Renders **bold** segments inside a plain string. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-zinc-950">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

export default function ServiceOverview({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="w-full bg-white text-zinc-950 py-16 sm:py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="max-w-[920px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a8280]">Overview</p>
          <h2 className="mt-4 text-[2.1rem] sm:text-[3rem] lg:text-[3.6rem] font-light tracking-[-0.03em] leading-[1.08] text-zinc-950">
            {detail.overviewTitle}
          </h2>

          <div className="mt-8 space-y-6">
            {detail.overview.map((para) => (
              <p key={para} className="text-[15px] sm:text-lg lg:text-[1.3rem] font-light leading-[1.65] text-zinc-600">
                <RichText text={para} />
              </p>
            ))}
          </div>

          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
            {detail.overviewFeatures.map((f) => (
              <li key={f.title} className="flex gap-3.5">
                <svg viewBox="0 0 16 16" fill="none" stroke="#1a8280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 w-4 h-4 shrink-0" aria-hidden="true">
                  <path d="M3 8.5 6.5 12 13 4" />
                </svg>
                <div>
                  <h3 className="text-[15px] font-semibold text-zinc-950">{f.title}</h3>
                  <p className="mt-1 text-[13px] sm:text-sm leading-[1.6] text-zinc-500">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
