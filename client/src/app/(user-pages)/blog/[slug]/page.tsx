import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema, faqListSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { POSTS, blogPath, getPost } from "@/lib/blog";
import ArticleHero from "@/components/ui/blog/article/article-hero";
import ArticleBody from "@/components/ui/blog/article/article-body";
import RelatedPosts from "@/components/ui/blog/article/related-posts";
import FaqSection from "@/components/ui/home/faq";
import Footer from "@/components/ui/home/footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: blogPath(slug),
    keywords: post.keywords,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="w-full bg-white text-zinc-950" style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}>
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.description,
            path: blogPath(slug),
            image: post.image,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            authorName: post.author.name,
            keywords: post.keywords,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: blogPath(slug) },
          ]),
          faqListSchema(post.faqs),
        ]}
      />
      <ArticleHero post={post} />
      <ArticleBody post={post} />
      <FaqSection
        items={post.faqs}
        heading={
          <>
            Questions about this topic, <span className="text-[#1a8280]">answered.</span>
          </>
        }
      />
      <RelatedPosts currentSlug={slug} />
      <Footer />
    </div>
  );
}
