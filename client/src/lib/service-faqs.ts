/**
 * Service-specific FAQs, shown on each /services/[slug] page and published as FAQPage schema.
 * Phrase questions the way people search (Google "People also ask" and AI assistants).
 * Keep answers factual: no prices, guarantees or claims you can't back up.
 */
export type Faq = { question: string; answer: string };

export const SERVICE_FAQS: Record<string, Faq[]> = {
  "web-design": [
    { question: "Why choose a web design company in Sri Lanka?", answer: "Sri Lankan design teams like Chronodec IT deliver international-quality work at a lower cost than agencies in Europe, the US or Australia. We work remotely with clients worldwide, with clear communication and regular progress updates." },
    { question: "How long does it take to design a website?", answer: "A typical business website takes 2–4 weeks to design, depending on the number of pages and how quickly feedback is given. Larger sites and web apps take longer, and we agree a clear timeline before starting." },
    { question: "Will my website be mobile-friendly and SEO-ready?", answer: "Yes. Every site we design is mobile-first and responsive, and built with clean headings, fast-loading layouts and structured content so it's ready to rank on Google and be understood by AI search tools." },
    { question: "Can you redesign my existing website?", answer: "Yes. We review your current site, analytics and goals, then redesign it to look modern, load faster and convert more visitors, while protecting the search rankings you already have." },
  ],
  "web-development": [
    { question: "What technologies do you use for web development?", answer: "We mainly build with Next.js, React, TypeScript and Node.js, with headless CMS platforms and cloud hosting. This gives you fast, secure websites and web apps that are easy to scale and maintain." },
    { question: "Can I outsource web development to Sri Lanka?", answer: "Yes. Chronodec IT works with clients in Sri Lanka and overseas. Outsourcing to Sri Lanka gives you experienced developers, overlapping working hours with many regions and a lower total cost." },
    { question: "Do you build custom web applications and SaaS platforms?", answer: "Yes. We build portals, dashboards, booking systems, internal tools and multi-tenant SaaS products with user roles, subscriptions and integrations." },
    { question: "Do you provide website maintenance after launch?", answer: "Yes. We offer ongoing maintenance including security updates, backups, monitoring, performance improvements and new features." },
  ],
  "mobile-app-development": [
    { question: "Do you build apps for both iOS and Android?", answer: "Yes. We use cross-platform frameworks such as Flutter and React Native to build one high-quality app that runs on both iOS and Android, saving time and budget." },
    { question: "How long does it take to build a mobile app?", answer: "A focused first version (MVP) usually takes 8–16 weeks, depending on features, integrations and design complexity. We help you prioritise the features that matter most for launch." },
    { question: "Will you publish my app on the App Store and Google Play?", answer: "Yes. We prepare store listings, handle compliance requirements and manage submission to the Apple App Store and Google Play." },
    { question: "Can you add features to an existing app?", answer: "Yes. We can review your current codebase and add new features, fix bugs, improve performance or redesign the user experience." },
  ],
  "ai-solutions": [
    { question: "How can AI help my business?", answer: "AI can answer customer questions, find information faster, recommend products, forecast demand and extract data from documents. We start by finding the use case with the clearest return for your business." },
    { question: "Do you build custom AI chatbots?", answer: "Yes. We build AI chatbots and assistants trained on your own content, such as your website, documents and FAQs, for customer support, sales and internal knowledge." },
    { question: "Is my data safe when using AI?", answer: "We design every AI solution with privacy and security in mind, control exactly what data the AI can access, and follow best practices for storing and processing your information." },
    { question: "Can you add AI to my existing website or software?", answer: "Yes. We integrate large language models and AI features into existing websites, apps and business systems through secure APIs." },
  ],
  "ai-agents-automation": [
    { question: "What is an AI agent?", answer: "An AI agent is software that can complete multi-step tasks on its own, such as reading emails, updating your CRM, answering customers or processing documents, within rules you set." },
    { question: "Which business tasks can be automated?", answer: "Common examples include lead capture and follow-up, customer support replies, data entry between systems, invoice and document processing, reporting and appointment scheduling." },
    { question: "Will AI automation replace my staff?", answer: "No. Automation takes over repetitive tasks so your team can focus on higher-value work. We build in approvals and hand-offs so people stay in control." },
    { question: "Can automation connect to the tools we already use?", answer: "Yes. We integrate with email, Google Workspace, Microsoft 365, CRMs, ERPs, spreadsheets and messaging apps." },
  ],
  "erp-software": [
    { question: "What is the difference between custom ERP and off-the-shelf ERP?", answer: "Off-the-shelf ERPs make you adapt to their workflows and usually charge per user. A custom ERP is built around how your business works, includes only the modules you need and has no per-user licence fees." },
    { question: "Which ERP modules can you build?", answer: "We build inventory, sales and purchasing, finance and accounting, HR and payroll, reporting dashboards and custom modules for your industry." },
    { question: "Can the ERP connect to my online store and accounting software?", answer: "Yes. We integrate ERP systems with e-commerce stores, POS systems, banking and accounting tools so data stays in sync automatically." },
    { question: "Is the ERP cloud-based?", answer: "Yes. Our ERP systems are cloud-based and secure, with role-based access so your team can use them from anywhere." },
  ],
  "ecommerce-development": [
    { question: "Which e-commerce platforms do you work with?", answer: "We build on Shopify, WooCommerce and custom headless e-commerce setups, and recommend the right platform for your products, budget and growth plans." },
    { question: "Can you integrate payment gateways?", answer: "Yes. We integrate local and international payment gateways, including card and digital wallet payments, set up securely." },
    { question: "Can my online store sync with my inventory or ERP?", answer: "Yes. We connect your store to your ERP or inventory system so stock levels, orders and fulfilment stay updated in real time." },
    { question: "Will my online store be optimised for SEO?", answer: "Yes. We build fast, mobile-friendly stores with structured product data and SEO-friendly product and category pages to help you rank on Google." },
  ],
  "digital-marketing-seo": [
    { question: "How long does SEO take to show results?", answer: "Most businesses start seeing meaningful SEO improvements within 3–6 months, depending on competition, the current state of the website and how much content is published." },
    { question: "What is AEO (Answer Engine Optimization)?", answer: "AEO is optimising your website so AI assistants such as ChatGPT, Gemini and Perplexity can understand your business and recommend it in their answers. It uses structured data, clear question-and-answer content and strong technical SEO." },
    { question: "Do you offer SEO for international markets?", answer: "Yes. We run SEO and digital marketing campaigns for businesses targeting Sri Lanka as well as international audiences." },
    { question: "How do you report on results?", answer: "We send clear monthly reports covering rankings, traffic, leads, conversions and return on ad spend, so you always know what your investment delivers." },
  ],
};
