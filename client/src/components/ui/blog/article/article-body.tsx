import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import type { BlogBlock, BlogPost } from "@/lib/blog";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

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

function Block({ block }: { block: BlogBlock }) {
  if (typeof block === "string") {
    return (
      <p>
        <RichText text={block} />
      </p>
    );
  }
  if (Array.isArray(block)) {
    return (
      <ul className="list-disc pl-5 space-y-2 marker:text-[#1a8280]">
        {block.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-zinc-200">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-[#eef7f6] text-zinc-950">
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {block.table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium text-zinc-900" : "text-zinc-600"}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleBody({ post }: { post: BlogPost }) {
  const services = post.relatedServices
    .map((slug) => SERVICE_PAGES.find((s) => s.slug === slug))
    .filter((s): s is (typeof SERVICE_PAGES)[number] => Boolean(s));

  return (
    <section className="w-full bg-white text-zinc-950 pt-12 sm:pt-16 pb-16 sm:pb-24">
      <article className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mx-auto max-w-[900px]">
        {/* Key takeaways (easy for search and AI answers to quote) */}
        <aside className="rounded-[28px] border border-[#1a8280]/25 p-5 sm:p-7" style={{ backgroundColor: "#f1faf8" }}>
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1a8280]/25 bg-white text-[11px] font-medium text-[#1a8280]"><span className="w-2 h-2 rounded-full bg-[#1a8280]" />Key takeaways</p>
          <ul className="mt-3 space-y-2">
            {post.takeaways.map((t) => (
              <li key={t} className="flex gap-2.5 text-[15px] leading-[1.65] text-zinc-700">
                <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#1a8280]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-10 space-y-10">
          {post.sections.map((s) => (
            <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-8">
              <h2 className="text-[1.45rem] sm:text-[1.7rem] font-normal tracking-[-0.02em] leading-[1.25] text-zinc-950">
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[16px] leading-[1.8] text-zinc-600">
                {s.body.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
        </div>

        {/* End-of-article call to action (full container width, aligned with the hero) */}
        <div className="mt-16 rounded-[28px] border border-[#02272c]/40 px-6 py-10 sm:px-10 sm:py-14 lg:py-16 text-white text-center flex flex-col items-center" style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #065a54 45%, #02272c 100%)" }}>
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-white/60">Need this built?</p>
          <p className="mt-4 max-w-[820px] text-[1.9rem] sm:text-[2.6rem] lg:text-[3.2rem] font-light tracking-[-0.03em] leading-[1.12]">Talk to the Chronodec IT team about your project.</p>
          {services.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {services.map((s) => (
                <Link key={s.slug} href={servicePath(s.slug)} className="rounded-full bg-white/10 border border-white/20 px-4 py-2 text-[13.5px] sm:text-[14px] hover:bg-white/20 transition-colors">
                  {s.label} →
                </Link>
              ))}
            </div>
          )}
          <div className="mt-10 inline-flex items-stretch gap-[2px] shadow-xl">
            <Link href="/contact" className="px-6 py-3 bg-white text-black text-[12px] font-medium tracking-wide hover:bg-zinc-200 transition-colors">
              Get a Free Quote
            </Link>
            <Link href="/contact" aria-label="Get a Free Quote" className="w-11 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors">
              <EightPointStar className="w-3.5 h-3.5 text-black" />
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
