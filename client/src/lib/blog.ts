export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author?: { name: string; role: string };
}

// Placeholder posts. Replace with real content (or a CMS) later.
export const LATEST_POST: BlogPost = {
  slug: "ai-team-collaboration",
  title: "Enhancing Team Collaboration with AI-Powered Products: A Game-Changer for Modern Workflows",
  excerpt:
    "AI copilots, shared knowledge and automated handoffs are changing how teams work together. Here is how modern teams cut the busywork, stay aligned and ship faster without adding more meetings.",
  author: { name: "Chronodeck Team", role: "Design & Engineering" },
  category: "AI & Automation",
  date: "Dec 5",
  readTime: "8 min read",
  image: "/images/studio-showcase.webp",
};

export const LATEST_LIST: BlogPost[] = [
  {
    slug: "intuitive-saas-interface",
    title: "Creating an intuitive user interface (UI) for your SaaS product",
    excerpt: "",
    category: "Design",
    date: "Dec 3",
    readTime: "6 min read",
    image: "/images/projects/dashboard.webp",
  },
  {
    slug: "ai-agents-busywork",
    title: "How AI agents take the busywork off your team's plate",
    excerpt: "",
    category: "AI & Automation",
    date: "Dec 1",
    readTime: "5 min read",
    image: "/images/projects/ai.webp",
  },
  {
    slug: "mobile-app-launch",
    title: "A practical checklist for launching your first mobile app",
    excerpt: "",
    category: "Mobile",
    date: "Nov 28",
    readTime: "7 min read",
    image: "/images/projects/mobile.webp",
  },
  {
    slug: "seo-that-converts",
    title: "SEO that converts: building pages people actually act on",
    excerpt: "",
    category: "Marketing",
    date: "Nov 24",
    readTime: "6 min read",
    image: "/images/service-marketing.webp",
  },
];

export const FEATURED_POSTS: BlogPost[] = [
  {
    slug: "erp-ecommerce-sync",
    title: "Why your store and your ERP should never be out of sync",
    excerpt:
      "Live inventory, orders and finance in one place means fewer mistakes, faster fulfilment and happier customers.",
    category: "ERP & E-Commerce",
    date: "Nov 20",
    readTime: "6 min read",
    image: "/images/service-erp-ecommerce.webp",
  },
  {
    slug: "ai-products-that-ship",
    title: "From idea to AI product: how we ship in weeks, not months",
    excerpt:
      "A look at our process for validating, designing and engineering AI features that real users rely on every day.",
    category: "Engineering",
    date: "Nov 15",
    readTime: "9 min read",
    image: "/images/product-ai-core.webp",
  },
  {
    slug: "growth-design-systems",
    title: "Design systems that help growing teams move faster",
    excerpt:
      "Consistent components and clear guidelines cut design debt and make every new page quicker to build.",
    category: "Design",
    date: "Nov 9",
    readTime: "5 min read",
    image: "/images/service-web-mobile.webp",
  },
  {
    slug: "seo-pages-that-convert",
    title: "SEO that converts: building pages people actually act on",
    excerpt:
      "Rankings only matter if visitors act. Here is how we structure pages for search and for conversion at the same time.",
    category: "Marketing",
    date: "Nov 4",
    readTime: "6 min read",
    image: "/images/service-marketing.webp",
  },
  {
    slug: "intuitive-saas-ui",
    title: "Creating an intuitive interface for your SaaS product",
    excerpt:
      "Clear hierarchy, honest empty states and fewer clicks: the small UI decisions that make software feel effortless.",
    category: "Design",
    date: "Oct 29",
    readTime: "7 min read",
    image: "/images/projects/dashboard.webp",
  },
  {
    slug: "mobile-app-checklist",
    title: "A practical checklist for launching your first mobile app",
    excerpt:
      "From store assets to analytics and push permissions, everything worth checking before you hit publish.",
    category: "Mobile",
    date: "Oct 22",
    readTime: "8 min read",
    image: "/images/projects/mobile.webp",
  },
];
