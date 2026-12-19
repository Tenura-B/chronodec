/**
 * Blog articles. Each post gets its own page at /blog/[slug], a sitemap entry and Article + FAQ schema.
 * Body blocks: a string is a paragraph (use **bold**), a string[] is a bullet list,
 * and { table } renders a comparison table.
 */
export type BlogBlock = string | string[] | { table: { head: string[]; rows: string[][] } };

export interface BlogSection {
  heading: string;
  body: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** SEO title (layout appends " | Chronodec IT"); keep under ~60 characters. */
  seoTitle: string;
  /** Meta description; keep under ~155 characters. */
  description: string;
  /** Short summary for cards. */
  excerpt: string;
  category: string;
  keywords: string[];
  /** ISO dates for schema and the sitemap. */
  datePublished: string;
  dateModified: string;
  readTime: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for cropping (e.g. "50% 30%" keeps the top of a tall photo). Defaults to centre. */
  imagePosition?: string;
  author: { name: string; role: string };
  /** "Key takeaways" box at the top, easy for AI answers to quote. */
  takeaways: string[];
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
  /** Service slugs this post promotes (linked at the end of the article). */
  relatedServices: string[];
}

const TENURA = { name: "Tenura Wijesooriya", role: "Chronodec IT" };
const KALHARA = { name: "Kalhara Lakshitha", role: "Chronodec IT" };
const NIMESHIKA = { name: "Nimeshika Senavirathna", role: "Chronodec IT" };

export const POSTS: BlogPost[] = [
  {
    slug: "why-nextjs-for-business-websites",
    title: "Why We Build Business Websites with Next.js: Speed, SEO and Scalability Explained",
    seoTitle: "Why Next.js for Business Websites: Speed & SEO",
    description:
      "Why Next.js is the best choice for fast, SEO-friendly business websites: server rendering, Core Web Vitals, scalability and how it compares to WordPress.",
    excerpt:
      "Server rendering, near-instant page loads and built-in SEO. Here's why Next.js powers the business websites we build, and how it compares to WordPress.",
    category: "Web Development",
    keywords: ["Next.js development company", "Next.js vs WordPress", "fast website development", "SEO friendly website", "web development company Sri Lanka"],
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "8 min read",
    image: "/images/blog/nextjs-business-websites.png",
    imageAlt: "Next.js logo, the framework used for fast, SEO-friendly business websites",
    author: TENURA,
    takeaways: [
      "Next.js renders pages on the server, so search engines and AI crawlers see full content instantly.",
      "Static generation and image optimisation make pages load in well under a second.",
      "Better Core Web Vitals scores support higher Google rankings and more conversions.",
      "It scales from a five-page site to a full web app without a rebuild.",
    ],
    sections: [
      {
        heading: "What is Next.js?",
        body: [
          "**Next.js** is an open-source framework built on React, the JavaScript library behind many of the world's most-used web apps. It adds the things a business website needs out of the box: **server-side rendering (SSR)**, **static site generation (SSG)**, image optimisation, routing and SEO tools.",
          "In simple terms, React makes interfaces interactive, and Next.js makes them fast, crawlable and ready for production.",
        ],
      },
      {
        heading: "1. Speed: pages that load almost instantly",
        body: [
          "Visitors leave slow sites. Next.js helps by doing heavy work before the page reaches the browser:",
          [
            "**Static generation** builds pages ahead of time, so they're served from a global CDN in milliseconds.",
            "**Automatic code splitting** sends only the JavaScript each page needs.",
            "**Built-in image optimisation** resizes and converts images to modern formats like WebP and AVIF.",
            "**Font optimisation** removes layout shifts caused by loading web fonts.",
          ],
          "The result is strong **Core Web Vitals** scores: Largest Contentful Paint (LCP), Interaction to Next Paint (INP) and Cumulative Layout Shift (CLS), which Google uses as ranking signals.",
        ],
      },
      {
        heading: "2. SEO and AEO built in",
        body: [
          "Many JavaScript sites render content in the browser, which means search engines may see an empty page at first. Next.js renders HTML on the server, so **Google, Bing and AI crawlers like GPTBot and PerplexityBot** receive the full content immediately.",
          "It also makes technical SEO straightforward: per-page titles and meta descriptions, canonical URLs, dynamic sitemaps, robots.txt and **JSON-LD structured data** that helps your business appear in rich results and AI answers.",
        ],
      },
      {
        heading: "3. Scalability: grow without rebuilding",
        body: [
          "A Next.js site can start as a simple marketing website and grow into a customer portal, booking system or SaaS product on the same codebase. API routes, server actions and a headless CMS let you add features without switching platforms.",
        ],
      },
      {
        heading: "Next.js vs WordPress",
        body: [
          "WordPress is popular and works well for simple blogs, but business sites often outgrow it. Here's how they compare:",
          {
            table: {
              head: ["", "Next.js", "WordPress"],
              rows: [
                ["Page speed", "Very fast (static + CDN)", "Depends on theme and plugins"],
                ["Security", "Small attack surface", "Frequent plugin vulnerabilities"],
                ["SEO control", "Full control in code", "Relies on plugins"],
                ["Scalability", "Website to web app", "Limited for custom apps"],
                ["Content editing", "Via headless CMS", "Built-in editor"],
              ],
            },
          },
          "For most growing businesses, a Next.js front end with a headless CMS gives the best of both: an easy editor for your team and a fast, secure site for your visitors.",
        ],
      },
      {
        heading: "When Next.js might not be the right fit",
        body: [
          "If you need a very small, rarely updated site on a tight budget, a simpler website builder may be enough. Next.js shines when speed, SEO, custom features or future growth matter, which is the case for most companies that rely on their website for leads and sales.",
        ],
      },
    ],
    faqs: [
      { question: "Is Next.js good for SEO?", answer: "Yes. Next.js renders pages on the server and supports static generation, so search engines and AI crawlers receive complete HTML. It also makes it easy to manage meta tags, sitemaps and structured data." },
      { question: "Is Next.js better than WordPress?", answer: "For business websites that need speed, security, custom features and room to grow, Next.js is usually the stronger choice. WordPress can suit simple blogs and very small sites." },
      { question: "Can I edit content on a Next.js website?", answer: "Yes. We connect Next.js sites to a headless CMS so your team can update pages, blog posts and images without touching code." },
    ],
    relatedServices: ["web-development", "web-design"],
  },
  {
    slug: "build-ai-chatbot-with-rag",
    title: "How to Build an AI Chatbot Trained on Your Business Data (RAG Explained Simply)",
    seoTitle: "How to Build an AI Chatbot with Your Own Data (RAG)",
    description:
      "A simple guide to building a custom AI chatbot that answers from your own business data using RAG: how it works, the tech stack, accuracy and data privacy.",
    excerpt:
      "Generic chatbots guess. RAG chatbots answer from your own documents. Here's how retrieval-augmented generation works and how to build one for your business.",
    category: "AI & Automation",
    keywords: ["custom AI chatbot development", "RAG chatbot", "AI chatbot for business", "LLM integration", "AI development company Sri Lanka"],
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "9 min read",
    image: "/images/blog/ai-chatbot.jpg",
    imageAlt: "Friendly AI chatbot robot answering customer messages",
    imagePosition: "50% 30%",
    author: KALHARA,
    takeaways: [
      "RAG (retrieval-augmented generation) lets an AI chatbot answer using your own content instead of guessing.",
      "Your documents are split into chunks, turned into embeddings and stored in a vector database.",
      "At question time, the most relevant chunks are retrieved and given to the language model as context.",
      "Good RAG chatbots cite sources, refuse to answer outside their knowledge and protect private data.",
    ],
    sections: [
      {
        heading: "Why generic AI chatbots aren't enough",
        body: [
          "Large language models (LLMs) are trained on public internet data. They don't know your prices, policies, products or processes, and when they don't know, they can confidently make things up. That's a risk no business can afford in front of customers.",
          "**Retrieval-augmented generation (RAG)** fixes this by giving the model the right information from your own knowledge base every time someone asks a question.",
        ],
      },
      {
        heading: "How RAG works, step by step",
        body: [
          [
            "**1. Collect your content:** website pages, FAQs, PDFs, product catalogues, policies and support tickets.",
            "**2. Chunk it:** split documents into small, meaningful passages.",
            "**3. Create embeddings:** convert each passage into a numeric vector that captures its meaning.",
            "**4. Store in a vector database:** so similar meanings can be searched in milliseconds.",
            "**5. Retrieve:** when a user asks a question, find the most relevant passages.",
            "**6. Generate:** send those passages to the LLM with instructions to answer only from them, ideally with sources.",
          ],
        ],
      },
      {
        heading: "A typical RAG tech stack",
        body: [
          {
            table: {
              head: ["Layer", "Common options"],
              rows: [
                ["Language model", "Leading hosted LLMs or open-source models"],
                ["Embeddings", "Provider embedding models or open-source alternatives"],
                ["Vector database", "pgvector (PostgreSQL), Pinecone, Qdrant, Weaviate"],
                ["Orchestration", "Custom code, LangChain or LlamaIndex"],
                ["Interface", "Website widget, WhatsApp, Slack or your own app"],
              ],
            },
          },
          "We choose the stack based on your data volume, budget, privacy requirements and where the chatbot needs to live.",
        ],
      },
      {
        heading: "Making answers accurate and trustworthy",
        body: [
          [
            "**Clear system instructions** so the bot answers only from retrieved content.",
            "**Source citations** so users can check where an answer came from.",
            "**Fallback to a human** when confidence is low or the question is sensitive.",
            "**Evaluation sets** of real questions to measure accuracy before and after changes.",
            "**Regular re-indexing** so new products and policies are picked up automatically.",
          ],
        ],
      },
      {
        heading: "Data privacy and security",
        body: [
          "Your chatbot should never expose internal or personal data. We apply role-based access to what the bot can retrieve, remove sensitive information before indexing, log conversations securely and choose providers with clear data-handling terms.",
        ],
      },
      {
        heading: "Where RAG chatbots deliver the most value",
        body: [
          [
            "Customer support that answers common questions 24/7.",
            "Sales assistants that recommend the right product or plan.",
            "Internal knowledge bots for HR policies, SOPs and technical docs.",
            "Onboarding assistants for new staff and customers.",
          ],
        ],
      },
    ],
    faqs: [
      { question: "What is a RAG chatbot?", answer: "A RAG chatbot uses retrieval-augmented generation: it searches your own documents for relevant information and gives it to an AI language model, so answers are based on your business data instead of guesses." },
      { question: "Is RAG better than fine-tuning a model?", answer: "For most business chatbots, yes. RAG is cheaper, easier to keep up to date and lets the bot cite sources. Fine-tuning is better for changing a model's style or behaviour than for adding knowledge." },
      { question: "Can the chatbot work on WhatsApp?", answer: "Yes. A RAG chatbot can be connected to your website, WhatsApp, Slack, Microsoft Teams or your own mobile app." },
    ],
    relatedServices: ["ai-solutions", "ai-agents-automation"],
  },
  {
    slug: "flutter-vs-react-native",
    title: "Flutter vs React Native in 2027: Which Should You Choose for Your App?",
    seoTitle: "Flutter vs React Native (2027): Which to Choose?",
    description:
      "Flutter vs React Native compared: performance, UI, development speed, cost and ecosystem, plus a clear guide to choosing the right framework for your app.",
    excerpt:
      "Both build iOS and Android apps from one codebase, but they suit different projects. A practical comparison of performance, UI, cost and hiring.",
    category: "Mobile",
    keywords: ["Flutter vs React Native", "cross-platform app development", "mobile app development Sri Lanka", "Flutter development company", "React Native development"],
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "8 min read",
    image: "/images/blog/flutter-vs-react-native.png",
    imageAlt: "Flutter logo versus React Native logo for cross-platform app development",
    author: NIMESHIKA,
    takeaways: [
      "Both frameworks build iOS and Android apps from a single codebase, saving time and budget.",
      "Flutter gives pixel-perfect, highly custom UI with consistent performance across devices.",
      "React Native fits teams already using React and apps that share logic with a web product.",
      "The right choice depends on your design needs, existing tech stack and long-term roadmap.",
    ],
    sections: [
      {
        heading: "What are Flutter and React Native?",
        body: [
          "**Flutter**, created by Google, uses the Dart language and draws its own interface with a high-performance rendering engine. **React Native**, created by Meta, uses JavaScript or TypeScript and React, and renders using native platform components.",
          "Both let you ship one app to the **Apple App Store and Google Play** from a single codebase, which is why they dominate cross-platform development.",
        ],
      },
      {
        heading: "Side-by-side comparison",
        body: [
          {
            table: {
              head: ["Factor", "Flutter", "React Native"],
              rows: [
                ["Language", "Dart", "JavaScript / TypeScript"],
                ["UI approach", "Own rendering engine, fully custom", "Native components"],
                ["Performance", "Consistently smooth animations", "Near-native, improved by the new architecture"],
                ["Code sharing with web", "Possible, less common", "Strong with React web apps"],
                ["Design consistency", "Identical on every device", "Follows each platform's look"],
                ["Ecosystem", "Growing, well-curated packages", "Very large JavaScript ecosystem"],
              ],
            },
          },
        ],
      },
      {
        heading: "Performance",
        body: [
          "Flutter compiles to native code and controls every pixel, which makes complex animations and custom interfaces very smooth. React Native's newer architecture has narrowed the gap considerably, and for most business apps, such as booking, e-commerce and dashboards, users won't notice a difference.",
        ],
      },
      {
        heading: "Design and user experience",
        body: [
          "Choose **Flutter** when your brand needs a distinctive, highly custom interface that looks exactly the same on every phone. Choose **React Native** when you want the app to feel like a standard iOS or Android app and follow each platform's conventions.",
        ],
      },
      {
        heading: "Development speed and cost",
        body: [
          "Both offer hot reload and fast iteration. React Native can be quicker if you already have a React website, since logic, types and developers can be shared. Flutter can be quicker for UI-heavy apps thanks to its rich built-in widget library. Either way, one codebase typically costs far less than building two separate native apps.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "**Choose Flutter if:**",
          ["You need a highly branded, animation-rich interface.", "Consistency across all devices is a priority.", "You're starting fresh without an existing React codebase."],
          "**Choose React Native if:**",
          ["You already have a React or Next.js web product.", "You want to share code and developers between web and mobile.", "You prefer native platform look and feel."],
          "Not sure? We recommend the framework after understanding your features, design goals and growth plans, not before.",
        ],
      },
    ],
    faqs: [
      { question: "Is Flutter faster than React Native?", answer: "Flutter often has an edge for complex animations and custom UI because it renders every pixel itself. For most business apps, both deliver smooth, near-native performance." },
      { question: "Which is cheaper, Flutter or React Native?", answer: "Costs are similar. React Native can save money if you already have a React web app to share code with, while Flutter can be faster for highly custom interfaces." },
      { question: "Can one app run on both iOS and Android?", answer: "Yes. Both Flutter and React Native build apps for iOS and Android from a single codebase." },
    ],
    relatedServices: ["mobile-app-development"],
  },
  {
    slug: "technical-seo-aeo-checklist",
    title: "Technical SEO and AEO Checklist: How to Make Your Website Visible on Google and ChatGPT",
    seoTitle: "Technical SEO & AEO Checklist for Google and ChatGPT",
    description:
      "A practical technical SEO and AEO checklist: schema markup, sitemaps, AI crawlers, Core Web Vitals and Q&A content to rank on Google and appear in AI answers.",
    excerpt:
      "Search is no longer just Google. This checklist covers the technical SEO and Answer Engine Optimization steps that help your site rank and get cited by AI.",
    category: "SEO & Marketing",
    keywords: ["technical SEO checklist", "AEO answer engine optimization", "how to rank on ChatGPT", "schema markup", "SEO company Sri Lanka"],
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "10 min read",
    image: "/images/blog/seo-aeo.png",
    imageAlt: "SEO and AEO overlapping under a magnifying glass, representing search and answer engine optimization",
    imagePosition: "50% 55%",
    author: TENURA,
    takeaways: [
      "AEO (Answer Engine Optimization) helps AI assistants like ChatGPT, Gemini and Perplexity understand and cite your website.",
      "Technical foundations come first: crawlability, sitemaps, fast pages and server-rendered HTML.",
      "JSON-LD schema tells search engines exactly who you are, what you offer and what your pages answer.",
      "Clear question-and-answer content is the easiest content for both Google and AI to quote.",
    ],
    sections: [
      {
        heading: "SEO vs AEO: what's the difference?",
        body: [
          "**SEO (Search Engine Optimization)** helps your pages rank in search results. **AEO (Answer Engine Optimization)** helps AI-powered assistants such as **ChatGPT search, Google AI Overviews, Gemini and Perplexity** understand your content and include your business in their answers.",
          "They share the same foundation: a technically sound, fast, well-structured website with trustworthy content.",
        ],
      },
      {
        heading: "1. Crawlability and indexing",
        body: [
          [
            "Submit an XML **sitemap** to Google Search Console and Bing Webmaster Tools.",
            "Check **robots.txt** doesn't block important pages or the CSS and JavaScript needed to render them.",
            "Allow reputable AI crawlers such as GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot if you want to be cited.",
            "Use **canonical URLs** to avoid duplicate content.",
            "Fix broken links, redirect chains and 404 errors.",
          ],
        ],
      },
      {
        heading: "2. Server-rendered, semantic HTML",
        body: [
          "Make sure your main content is in the HTML the server sends, not only loaded later by JavaScript. Use one clear **H1** per page, logical H2/H3 headings, descriptive link text and meaningful image **alt text**. Frameworks like Next.js make this the default.",
        ],
      },
      {
        heading: "3. Structured data (JSON-LD schema)",
        body: [
          "Schema markup is the clearest way to tell machines what your page is about. The most valuable types for a business website are:",
          {
            table: {
              head: ["Schema type", "Use it for"],
              rows: [
                ["Organization / LocalBusiness", "Your name, logo, address, contact details and social profiles"],
                ["Service", "Each service page"],
                ["FAQPage", "Question-and-answer sections"],
                ["Article / BlogPosting", "Blog posts and guides"],
                ["BreadcrumbList", "Page hierarchy in search results"],
              ],
            },
          },
          "Validate your markup with Google's Rich Results Test before publishing.",
        ],
      },
      {
        heading: "4. Core Web Vitals and page speed",
        body: [
          [
            "**LCP** under 2.5 seconds: optimise hero images and server response time.",
            "**INP** under 200 ms: reduce heavy JavaScript.",
            "**CLS** under 0.1: set image dimensions and avoid layout jumps.",
            "Serve images in WebP/AVIF and use a CDN.",
          ],
        ],
      },
      {
        heading: "5. Content written to be quoted",
        body: [
          [
            "Answer the main question in the first two sentences of a section.",
            "Add FAQ sections using the exact questions customers ask.",
            "Use lists, steps and comparison tables that are easy to extract.",
            "Show expertise: author names, dates, real examples and clear sources.",
            "Keep business details identical across your site, Google Business Profile and directories.",
          ],
        ],
      },
      {
        heading: "6. Authority and trust signals",
        body: [
          "Search engines and AI tools trust businesses that others talk about. Collect genuine reviews, list your company on reputable directories, publish case studies and earn links from industry sites and partners.",
        ],
      },
    ],
    faqs: [
      { question: "What is AEO?", answer: "AEO (Answer Engine Optimization) is the practice of optimising your website so AI assistants such as ChatGPT, Gemini and Perplexity can understand your content and recommend your business in their answers." },
      { question: "How do I get my website to show up in ChatGPT?", answer: "Allow AI crawlers in robots.txt, make sure your content is server-rendered, add structured data, publish clear question-and-answer content and build authority through reviews, directories and quality links." },
      { question: "Does schema markup improve rankings?", answer: "Schema doesn't directly boost rankings, but it helps search engines understand your pages, can unlock rich results that increase clicks, and makes your content easier for AI tools to use." },
    ],
    relatedServices: ["digital-marketing-seo", "web-development"],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const blogPath = (slug: string) => `/blog/${slug}`;

/** "Dec 17, 2026" style date for cards. */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Newest post, shown large at the top of /blog. */
export const LATEST_POST = POSTS[0];
/** Remaining posts, shown as cards. */
export const FEATURED_POSTS = POSTS.slice(1);
