import React from "react";
import Link from "next/link";
import { CONTAINER } from "@/components/ui/services/services-shared";
import { POSTS, blogPath, formatDate } from "@/lib/blog";

export default function RelatedPosts({ currentSlug }: { currentSlug: string }) {
  const posts = POSTS.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (!posts.length) return null;

  return (
    <section className="w-full bg-[#f3f7f6] text-zinc-950 py-14 sm:py-20">
      <div className={CONTAINER}>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a8280]">Keep reading</p>
        <h2 className="mt-3 text-[1.9rem] sm:text-[2.5rem] font-light tracking-[-0.03em]">More from the blog</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <Link key={p.slug} href={blogPath(p.slug)} className="group flex flex-col rounded-[22px] border border-zinc-200 bg-white p-3 transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(2,39,44,0.45)]">
              <div className="relative aspect-[1200/630] overflow-hidden rounded-2xl bg-[#f4fbfa]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt} width={1200} height={630} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ objectPosition: p.imagePosition }} />
              </div>
              <div className="px-2 pt-4 pb-2 flex flex-col flex-1">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#1a8280]">{p.category}</span>
                <h3 className="mt-2 text-lg font-medium leading-snug group-hover:text-[#1a8280] transition-colors">{p.title}</h3>
                <div className="mt-auto pt-4 flex items-center gap-2.5">
                  <span aria-hidden="true" className="w-7 h-7 text-[10px] shrink-0 rounded-full flex items-center justify-center font-medium text-white" style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}>{p.author.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-zinc-900 truncate">{p.author.name}</p>
                    <p className="text-[11px] text-zinc-500">{formatDate(p.datePublished)} • {p.readTime}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
