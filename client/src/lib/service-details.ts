/**
 * Content for the individual /services/[slug] pages.
 * Only services listed here get a page (and a sitemap entry); add one entry per service as it's written.
 */
export interface ServiceDetail {
  /** SEO title (the layout appends " | Chronodec IT"). */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  /** Hero */
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  /** Overview: heading, paragraphs (wrap words in **double asterisks** to bold them) and a feature checklist */
  overviewTitle: string;
  overview: string[];
  overviewFeatures: { title: string; text: string }[];
  /** "How we can help" grid */
  help: { title: string; text: string }[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "web-design": {
    seoTitle: "Modern Web Design Company in Sri Lanka",
    seoDescription:
      "Chronodec IT is a Sri Lankan web design and software company creating modern, fast, SEO-ready websites with premium UI/UX for businesses in Sri Lanka and around the world.",
    keywords: [
      "web design company Sri Lanka",
      "best web design company in Sri Lanka",
      "top software companies in Sri Lanka",
      "modern website design",
      "UI UX design agency Sri Lanka",
      "outsource web design Sri Lanka",
      "offshore web design company",
      "Next.js website design",
      "SEO friendly web design",
    ],
    intro:
      "Premium, modern websites designed in Sri Lanka for ambitious brands worldwide, built to win trust in seconds and turn visitors into customers.",
    heroImage: "/images/projects/dashboard.webp",
    heroImageAlt: "Modern website UI design by Chronodec IT, a web design and software company in Sri Lanka",
    overviewTitle: "World-class web design from Sri Lanka, for businesses everywhere",
    overview: [
      "Your website is often the first impression people get of your business. Chronodec IT is a **web design and software company in Sri Lanka** that creates **modern, high-performance websites** for clients at home and abroad. We combine international design standards with the cost advantage of a Sri Lankan team, so you get **top-tier work without agency overheads**.",
      "We design with the **latest technologies**, including Next.js, React and headless CMS platforms, so your site is fast, secure and easy to grow. Every page is **SEO and AEO-ready from day one**, with clean semantic structure, structured data and fast load times that help you rank on Google and get recommended by AI search tools like ChatGPT, Gemini and Perplexity.",
    ],
    overviewFeatures: [
      { title: "Premium, custom design", text: "No templates. A unique, brand-led look built to international design standards." },
      { title: "Latest web technologies", text: "Next.js, React and modern tooling for fast, secure and scalable websites." },
      { title: "SEO & AEO-ready", text: "Structured data, semantic HTML and Core Web Vitals tuned to rank on Google and AI search." },
      { title: "Clients worldwide", text: "Remote-first delivery with clear communication, whatever your time zone." },
    ],
    help: [
      { title: "UX research & strategy", text: "Interviews, analytics and competitor reviews that show what your visitors need and where they drop off." },
      { title: "Wireframes & user flows", text: "Clear page structures and journeys agreed before visual design, so nothing important gets missed." },
      { title: "UI & visual design", text: "Modern, brand-aligned interfaces that build trust and make your key actions stand out." },
      { title: "Landing pages", text: "Focused pages for campaigns and launches, designed to convert paid and organic traffic." },
      { title: "Design systems", text: "Reusable components, colours and type rules that keep every new page consistent and fast to build." },
      { title: "Prototypes & testing", text: "Clickable prototypes tested with real users, so you launch with confidence instead of guesswork." },
    ],
  },
  "web-development": {
    seoTitle: "Web Development Company in Sri Lanka",
    seoDescription:
      "Custom web development from Chronodec IT, a Sri Lankan software company. Fast, secure Next.js and React websites, web apps and SaaS platforms for clients in Sri Lanka and worldwide.",
    keywords: [
      "web development company Sri Lanka",
      "custom web application development",
      "Next.js development company",
      "React development Sri Lanka",
      "SaaS development Sri Lanka",
      "outsource web development Sri Lanka",
      "offshore web development company",
      "top software companies in Sri Lanka",
    ],
    intro:
      "Fast, secure and scalable websites and web apps, engineered with clean code and the latest technologies by a Sri Lankan team trusted by clients worldwide.",
    heroImage: "/images/service-web-mobile.webp",
    heroImageAlt: "Custom web application developed by Chronodec IT, a web development company in Sri Lanka",
    overviewTitle: "Web development that's fast, secure and built to scale",
    overview: [
      "A great design only works if it's built well. Chronodec IT is a **web development company in Sri Lanka** that engineers **custom websites, web applications and SaaS platforms** for start-ups and established businesses at home and abroad. We write clean, maintainable code that your business can grow on for years, not months.",
      "We build with **Next.js, React, Node.js and modern cloud infrastructure**, so your site loads fast, ranks well and stays secure. Every project includes **server-side rendering, structured data and Core Web Vitals optimisation**, making it easy for Google and AI search tools to find, understand and recommend your business.",
    ],
    overviewFeatures: [
      { title: "Modern tech stack", text: "Next.js, React, TypeScript and Node.js for fast, reliable and future-proof builds." },
      { title: "Built for performance", text: "Server-side rendering, caching and optimised assets for near-instant page loads." },
      { title: "Secure by default", text: "Best-practice authentication, data protection and regular security updates." },
      { title: "Scales with you", text: "Cloud-ready architecture that handles growth in users, content and features." },
    ],
    help: [
      { title: "Custom websites", text: "High-performance marketing and business websites, built from your design or ours." },
      { title: "Web applications", text: "Portals, dashboards and internal tools that streamline how your team works." },
      { title: "SaaS platforms", text: "Multi-tenant products with subscriptions, user roles and analytics, ready to scale." },
      { title: "CMS & headless builds", text: "Easy-to-edit content with headless CMS platforms, without slowing your site down." },
      { title: "API & integrations", text: "Connect payment gateways, CRMs, ERPs and third-party services into one smooth system." },
      { title: "Maintenance & support", text: "Monitoring, updates, backups and improvements, so your site keeps performing." },
    ],
  },
  "mobile-app-development": {
    seoTitle: "Mobile App Development Company in Sri Lanka",
    seoDescription:
      "iOS and Android app development from Chronodec IT in Sri Lanka. Cross-platform Flutter and React Native apps with beautiful UI, built for start-ups and businesses worldwide.",
    keywords: [
      "mobile app development company Sri Lanka",
      "app developers Sri Lanka",
      "iOS app development",
      "Android app development",
      "Flutter app development",
      "React Native development",
      "outsource app development Sri Lanka",
      "top software companies in Sri Lanka",
    ],
    intro:
      "Smooth, intuitive iOS and Android apps that your customers love to use, designed and developed by a Sri Lankan team for businesses worldwide.",
    heroImage: "/images/projects/mobile.webp",
    heroImageAlt: "Mobile app designed and developed by Chronodec IT, an app development company in Sri Lanka",
    overviewTitle: "Mobile apps your customers keep coming back to",
    overview: [
      "Your app lives on your customers' home screens, so it has to be fast, simple and reliable. Chronodec IT is a **mobile app development company in Sri Lanka** building **iOS and Android apps** for start-ups, retailers, service businesses and enterprises around the world.",
      "We use **cross-platform frameworks like Flutter and React Native** to ship one high-quality codebase to both app stores, saving you time and budget without compromising on performance. From UI design and backend APIs to **App Store and Google Play launch**, we handle the full journey and keep improving your app after release.",
    ],
    overviewFeatures: [
      { title: "iOS & Android", text: "One cross-platform codebase that feels native on every device." },
      { title: "Beautiful app UI", text: "Clean, intuitive interfaces designed around how your users actually behave." },
      { title: "Backend & APIs", text: "Secure cloud backends, user accounts, payments and push notifications." },
      { title: "Launch & growth", text: "Store listings, analytics and ongoing updates after your app goes live." },
    ],
    help: [
      { title: "App strategy & MVP", text: "Define the core features that matter and launch a focused first version fast." },
      { title: "UI/UX for mobile", text: "Thumb-friendly layouts, smooth animations and accessible design." },
      { title: "Cross-platform builds", text: "Flutter and React Native apps for iOS and Android from one codebase." },
      { title: "Offline & real-time", text: "Apps that work without signal and sync instantly when back online." },
      { title: "App Store launch", text: "Store assets, compliance and submission handled for a smooth approval." },
      { title: "Support & updates", text: "OS updates, new features and performance monitoring after launch." },
    ],
  },
  "ai-solutions": {
    seoTitle: "AI Development Company in Sri Lanka",
    seoDescription:
      "Practical AI solutions from Chronodec IT in Sri Lanka. Custom AI features, chatbots, smart search, predictive analytics and LLM integrations for businesses worldwide.",
    keywords: [
      "AI development company Sri Lanka",
      "AI solutions Sri Lanka",
      "custom AI development",
      "AI chatbot development",
      "LLM integration services",
      "machine learning Sri Lanka",
      "generative AI development",
      "top software companies in Sri Lanka",
    ],
    intro:
      "Practical AI that adds real value to your product and business, from smart chatbots to predictive insights, built by a Sri Lankan team working with clients worldwide.",
    heroImage: "/images/service-ai.webp",
    heroImageAlt: "AI solution developed by Chronodec IT, an AI development company in Sri Lanka",
    overviewTitle: "AI solutions that solve real business problems",
    overview: [
      "AI is only valuable when it saves time, cuts costs or helps you sell more. Chronodec IT is an **AI development company in Sri Lanka** that builds **practical AI features** into websites, apps and business systems, starting with a clear use case and measurable results, not hype.",
      "We work with leading **large language models (LLMs)** and machine learning tools to create **AI chatbots, smart search, recommendations, document understanding and predictive analytics**. Every solution is designed with **data privacy and security** in mind and can connect to the systems you already use.",
    ],
    overviewFeatures: [
      { title: "Use-case first", text: "We start with the problem and the ROI, then pick the right AI approach." },
      { title: "Latest AI models", text: "Integrations with leading LLMs and ML tools, without vendor lock-in." },
      { title: "Privacy & security", text: "Your data is protected, with clear controls over what AI can access." },
      { title: "Fast prototypes", text: "A working proof of concept in weeks, so you see value before scaling." },
    ],
    help: [
      { title: "AI chatbots & assistants", text: "Customer support and sales assistants trained on your own content." },
      { title: "Smart search", text: "Search that understands meaning, not just keywords, across your products and documents." },
      { title: "Recommendations", text: "Personalised product and content suggestions that lift engagement and sales." },
      { title: "Predictive analytics", text: "Forecast demand, churn and trends from the data you already have." },
      { title: "Document AI", text: "Extract, summarise and classify information from PDFs, forms and emails." },
      { title: "LLM integration", text: "Add generative AI features to your existing website, app or software." },
    ],
  },
  "ai-agents-automation": {
    seoTitle: "AI Agents & Business Automation in Sri Lanka",
    seoDescription:
      "Custom AI agents and workflow automation from Chronodec IT, Sri Lanka. Automate repetitive tasks, lead handling, support and document processing for businesses worldwide.",
    keywords: [
      "AI agents development",
      "AI automation Sri Lanka",
      "business process automation",
      "workflow automation services",
      "custom AI agent development",
      "AI automation agency",
      "RPA Sri Lanka",
      "top software companies in Sri Lanka",
    ],
    intro:
      "Custom AI agents and automated workflows that take repetitive work off your team's plate, so people can focus on what grows the business.",
    heroImage: "/images/product-ai-core.webp",
    heroImageAlt: "AI agent and workflow automation built by Chronodec IT in Sri Lanka",
    overviewTitle: "Automate the busywork with custom AI agents",
    overview: [
      "Every business has tasks that eat hours but don't need a human: copying data between systems, answering the same questions, chasing follow-ups. Chronodec IT builds **custom AI agents and workflow automation** that handle this work **24/7, accurately and at scale**.",
      "Our agents connect to the tools you already use, such as **email, CRMs, spreadsheets, ERPs and messaging apps**, and can read documents, make decisions within rules you set, and hand off to your team when needed. We map your processes first, so automation saves real time from day one.",
    ],
    overviewFeatures: [
      { title: "Works 24/7", text: "Agents that respond, process and follow up around the clock." },
      { title: "Connects your tools", text: "Integrations with email, CRMs, ERPs, Google Workspace and more." },
      { title: "Human in the loop", text: "Clear rules and approvals, so your team stays in control." },
      { title: "Measurable savings", text: "Dashboards that track hours saved and tasks completed." },
    ],
    help: [
      { title: "Process audit", text: "We map your workflows and find the tasks worth automating first." },
      { title: "Custom AI agents", text: "Agents that research, respond, update records and complete multi-step tasks." },
      { title: "Lead automation", text: "Capture, qualify and follow up with leads instantly across channels." },
      { title: "Support automation", text: "AI that answers common questions and routes complex ones to your team." },
      { title: "Document processing", text: "Read invoices, forms and contracts and push the data where it belongs." },
      { title: "Monitoring & tuning", text: "Ongoing improvements so your automations get smarter over time." },
    ],
  },
  "erp-software": {
    seoTitle: "Custom ERP Software Development in Sri Lanka",
    seoDescription:
      "Custom ERP software from Chronodec IT, Sri Lanka. Inventory, finance, HR, payroll and reporting in one system, tailored to how your business works.",
    keywords: [
      "ERP software Sri Lanka",
      "custom ERP development",
      "ERP system Sri Lanka",
      "inventory management software",
      "HR and payroll software Sri Lanka",
      "business management software",
      "cloud ERP development",
      "top software companies in Sri Lanka",
    ],
    intro:
      "One custom system for inventory, finance, HR and operations, built around how your business actually works instead of forcing you into rigid software.",
    heroImage: "/images/product-commerce-tablet.webp",
    heroImageAlt: "Custom ERP software dashboard built by Chronodec IT in Sri Lanka",
    overviewTitle: "Custom ERP software that fits your business",
    overview: [
      "Spreadsheets and disconnected tools slow growing businesses down. Chronodec IT develops **custom ERP software in Sri Lanka** that brings **inventory, sales, finance, HR and payroll** into one secure, cloud-based system, giving you a single source of truth and real-time visibility across the business.",
      "Unlike off-the-shelf ERPs, we build **only the modules you need**, shaped around your workflows, with **role-based access, live dashboards and integrations** with your website, e-commerce store and accounting tools. No per-user licence fees, and full ownership of your system.",
    ],
    overviewFeatures: [
      { title: "Tailored modules", text: "Only the features you need, designed around your real processes." },
      { title: "Real-time reporting", text: "Live dashboards for stock, sales, cash flow and performance." },
      { title: "Cloud & secure", text: "Access from anywhere with role-based permissions and backups." },
      { title: "No licence fees", text: "You own the system, with no per-user costs as your team grows." },
    ],
    help: [
      { title: "Inventory management", text: "Track stock across locations with alerts, transfers and batch tracking." },
      { title: "Sales & purchasing", text: "Quotes, orders, invoices and supplier management in one flow." },
      { title: "Finance & accounting", text: "Ledgers, expenses and reports that keep your numbers accurate." },
      { title: "HR & payroll", text: "Employee records, attendance, leave and payroll, built for local rules." },
      { title: "Dashboards & reports", text: "The numbers you need, updated live and ready to export." },
      { title: "Integrations", text: "Connect your ERP to e-commerce, POS, banking and accounting tools." },
    ],
  },
  "ecommerce-development": {
    seoTitle: "E-Commerce Website Development in Sri Lanka",
    seoDescription:
      "E-commerce development from Chronodec IT, Sri Lanka. Fast online stores with local and international payments, live stock sync and ERP integration for brands worldwide.",
    keywords: [
      "e-commerce development Sri Lanka",
      "online store development",
      "e-commerce website design Sri Lanka",
      "Shopify development Sri Lanka",
      "WooCommerce development",
      "headless e-commerce",
      "payment gateway integration Sri Lanka",
      "top software companies in Sri Lanka",
    ],
    intro:
      "Fast, conversion-focused online stores connected to your back office, with live stock, orders and payments working together in one system.",
    heroImage: "/images/service-erp-ecommerce.webp",
    heroImageAlt: "E-commerce website developed by Chronodec IT in Sri Lanka",
    overviewTitle: "Online stores built to sell, and connected to everything",
    overview: [
      "A slow or confusing store loses sales. Chronodec IT designs and develops **e-commerce websites in Sri Lanka** that load fast, look premium and make buying effortless on any device, for brands selling locally and **internationally**.",
      "We build on platforms like **Shopify, WooCommerce and custom headless setups**, and connect your store to **ERP, inventory and accounting systems** so stock, orders and fulfilment stay in sync automatically. Local and international **payment gateways**, shipping integrations and SEO-friendly product pages are included.",
    ],
    overviewFeatures: [
      { title: "Fast, mobile stores", text: "Speed-optimised shopping that converts on phones and desktops." },
      { title: "Payments built in", text: "Local and international payment gateways, set up securely." },
      { title: "Live stock sync", text: "Inventory and orders synced with your ERP or warehouse in real time." },
      { title: "SEO product pages", text: "Structured product data that helps you rank on Google Shopping and search." },
    ],
    help: [
      { title: "Store design", text: "Brand-led storefronts with product pages designed to convert." },
      { title: "Platform setup", text: "Shopify, WooCommerce or custom headless builds, chosen for your needs." },
      { title: "Payment integration", text: "Card, wallet and local payment gateways integrated securely." },
      { title: "ERP & inventory sync", text: "Connect your store to stock, orders and accounting automatically." },
      { title: "Shipping & fulfilment", text: "Courier integrations, tracking and multi-warehouse fulfilment." },
      { title: "Growth & analytics", text: "Conversion tracking, abandoned cart recovery and sales reports." },
    ],
  },
  "digital-marketing-seo": {
    seoTitle: "SEO & Digital Marketing Agency in Sri Lanka",
    seoDescription:
      "SEO, AEO and digital marketing from Chronodec IT, Sri Lanka. Technical SEO, content, Google Ads and social media campaigns that bring qualified leads from Sri Lanka and worldwide.",
    keywords: [
      "SEO company Sri Lanka",
      "digital marketing agency Sri Lanka",
      "SEO services Sri Lanka",
      "AEO answer engine optimization",
      "technical SEO services",
      "Google Ads management Sri Lanka",
      "social media marketing Sri Lanka",
      "international SEO services",
    ],
    intro:
      "Search-first marketing that gets you found on Google and AI search, and turns that traffic into qualified leads and sales.",
    heroImage: "/images/service-marketing.webp",
    heroImageAlt: "SEO and digital marketing campaign by Chronodec IT, Sri Lanka",
    overviewTitle: "SEO and digital marketing that brings in qualified leads",
    overview: [
      "Being great at what you do isn't enough if customers can't find you. Chronodec IT is an **SEO and digital marketing agency in Sri Lanka** helping businesses rank higher on **Google** and get recommended by **AI search tools like ChatGPT, Gemini and Perplexity**, for local and international audiences.",
      "We combine **technical SEO, AEO (Answer Engine Optimization), content strategy, Google Ads and social media marketing** into one growth plan. Because we also build websites, we fix the technical issues that hold rankings back, and track every campaign against real leads and revenue, not vanity metrics.",
    ],
    overviewFeatures: [
      { title: "Technical SEO", text: "Speed, structure, schema and indexing fixed at the code level." },
      { title: "AEO for AI search", text: "Content and structured data that AI assistants can understand and cite." },
      { title: "Content that ranks", text: "Keyword-led pages and articles that answer what your customers search." },
      { title: "Clear reporting", text: "Monthly reports on rankings, traffic, leads and return on spend." },
    ],
    help: [
      { title: "SEO audit & strategy", text: "A full technical, content and competitor audit with a clear action plan." },
      { title: "On-page & technical SEO", text: "Fix speed, structure, schema and indexing issues that hold you back." },
      { title: "Content marketing", text: "Service pages, blogs and guides that rank and convert." },
      { title: "Google Ads (PPC)", text: "Targeted search and display campaigns that deliver leads fast." },
      { title: "Social media marketing", text: "Campaigns and content that grow your audience and brand." },
      { title: "Analytics & CRO", text: "Tracking and conversion optimisation that turn traffic into revenue." },
    ],
  },
};

export const SERVICE_DETAIL_SLUGS = Object.keys(SERVICE_DETAILS);
