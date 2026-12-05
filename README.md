# Chronodec IT website

Marketing website for **Chronodec IT**, a digital marketing and IT agency in Kandy, Sri Lanka, live at [chronodec.com](https://chronodec.com).

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. It ships as a Docker image and deploys to a VPS through GitHub Actions.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, services, projects, testimonials, FAQ |
| `/about` | About and services: mission and vision, quote, pricing, FAQ |
| `/work` | Our Work: filterable project showcase |
| `/blog` | Blog: latest post and featured posts |
| `/contact` | Contact: quotation and project enquiry form |

## Project structure

```
chrono-site/
├── client/                  Next.js application
│   ├── public/              Static files (images as WebP, llms.txt)
│   └── src/
│       ├── app/             Routes, layout, sitemap, robots, manifest, social images
│       ├── components/
│       │   ├── seo/         JSON-LD component
│       │   └── ui/          Page sections (home, services, work, blog, contact)
│       └── lib/             Site config, SEO and schema helpers, content data
├── deploy/                  Caddyfile and VPS setup script
├── docker-compose.yml       Production stack (app + Caddy)
├── .github/workflows/       CI and deploy pipelines
└── DEPLOY.md                Step-by-step deployment guide
```

## Getting started

Requires Node.js 22 or newer.

```bash
cd client
cp .env.example .env.local     # optional: edit the values
npm install
npm run dev                    # http://localhost:3000
```

### Scripts (run inside `client/`)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |

> This project uses a version of Next.js with breaking changes from older releases. Read `client/AGENTS.md` and the docs in `client/node_modules/next/dist/docs/` before changing framework-level code.

## Configuration

All settings are optional environment variables, read in [client/src/lib/site.ts](client/src/lib/site.ts). Copy [client/.env.example](client/.env.example) to `client/.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL (defaults to `https://chronodec.com`) |
| `NEXT_PUBLIC_ADDRESS_STREET`, `NEXT_PUBLIC_ADDRESS_POSTAL_CODE` | Office address for local SEO |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` | Contact details for structured data |
| `NEXT_PUBLIC_SOCIAL_LINKS` | Comma-separated profile URLs |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Search engine verification tokens |

`NEXT_PUBLIC_*` values are baked in at build time. Anything left blank is simply left out of the structured data. Never commit real `.env` files; only `.env.example` is tracked.

## SEO, GEO and AEO

- Per-page titles, descriptions, canonical URLs and Open Graph / Twitter cards (`src/lib/seo.ts`)
- JSON-LD structured data: local business, website, breadcrumbs, FAQ and services (`src/lib/schema.ts`)
- Local (GEO) signals for Kandy, Sri Lanka: schema address and map pin, geo meta tags, location in page copy
- Answer-engine (AEO) signals: FAQ content in `src/lib/faq-data.ts`, `public/llms.txt`, AI crawlers allowed in `robots.ts`
- `sitemap.xml`, `robots.txt`, web manifest and a generated social share image
- When page content changes meaningfully, update `CONTENT_LAST_MODIFIED` in `src/lib/site.ts`

## Content to replace before launch

The following is placeholder content:

- Blog posts: `client/src/lib/blog.ts`
- Portfolio projects and their images: `client/src/components/ui/work/featured-projects.tsx`
- Pricing plans and prices: `client/src/components/ui/services/pricing.tsx`
- Testimonials: `client/src/components/ui/home/testimonials.tsx`
- Mission and vision text, and the contact person details: `client/src/components/ui/services/mission-vision.tsx`, `client/src/components/ui/contact/contact-section.tsx`
- Social links in the contact section (currently `#`) and the footer links
- The contact and footer forms do not send messages yet. Connect them to your email service or a backend.

## Images

Site images in `client/public/images` are WebP, resized to a maximum width of 1800px. Convert new images to WebP before adding them to keep pages fast.

## Deployment

Pushing to `main` runs lint and type-check, builds a Docker image, pushes it to GitHub Container Registry and deploys it to the VPS over SSH. Caddy serves it over HTTPS.

Full setup (DNS, VPS, secrets, rollback): see [DEPLOY.md](DEPLOY.md).

Run the container locally:

```bash
cd client
docker build -t chronodec-site .
docker run --rm -p 3000:3000 chronodec-site
```
