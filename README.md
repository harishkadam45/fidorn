# Fidorn — Marketing Website

Astro + React + TypeScript + Tailwind CSS v4. Static, fast, and built for **SEO, GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization)**.

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build to /dist
npm run preview   # serve the production build
npm run og        # regenerate favicons, logo.png and OG image from SVG
```

Set the production domain in `.env` (see `.env.example`):

```
SITE_URL=https://www.fidorn.com
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxx   # optional
```

## Structure

```
src/
  config/site.ts          Brand, contact, nav — single source of truth
  data/                   Solutions, FAQs, features, integrations (all page copy)
  content/blog/*.md       Blog posts (typed content collection)
  lib/schema.ts           JSON-LD builders (Organization, SoftwareApplication, FAQPage, HowTo, BlogPosting…)
  layouts/                BaseLayout (head/SEO/header/footer), LegalLayout
  components/
    seo/                  SEO head tags, Breadcrumbs
    layout/               Header, Footer
    sections/             Hero, AnswerBox, Pillars, HowItWorks, FAQ, CTA…
    islands/              React islands: MobileNav, DashboardPreview, ContactForm
    ui/                   Button, Icon, Logo, SectionHeading
  pages/                  Routes + robots.txt, llms.txt, llms-full.txt, rss.xml endpoints
```

## Pages

`/`, `/platform/`, `/solutions/` + 4 solution pages, `/integrations/`, `/security/`, `/about/`, `/contact/`, `/faq/`, `/blog/` + posts, `/legal/privacy/`, `/legal/terms/`, `404`.

Add a solution → add an entry in `src/data/solutions.ts` (page, nav-ready data, FAQ schema, sitemap and llms.txt update automatically).
Add a blog post → drop a `.md` file into `src/content/blog/`.

## SEO / GEO / AEO checklist (built in)

| Area | Implementation |
| --- | --- |
| Meta | Unique title + description per page, canonical, robots, hreflang, Open Graph, Twitter cards |
| Sitemap | `@astrojs/sitemap` → `/sitemap-index.xml` with priority/changefreq/lastmod |
| robots.txt | Allows search engines **and** AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) |
| llms.txt | `/llms.txt` (site map for LLMs) and `/llms-full.txt` (full content in Markdown) |
| Structured data | Organization, WebSite, WebPage, SoftwareApplication, BreadcrumbList, FAQPage, HowTo, BlogPosting, ItemList, Speakable |
| Answer-first content | "Quick answer" box on key pages; FAQ answers lead with a direct one-sentence answer |
| Semantics | One `<h1>` per page, logical heading order, landmarks, breadcrumbs, skip link |
| Performance | Static HTML, zero JS by default, React only for 3 small islands, self-hosted preloaded font |
| Responsive | Tested at 320 / 360 / 414 / 768 / 1024 / 1440 px with no horizontal scroll |
| Feeds | `/rss.xml` for resources |

## Before launch — TODO(client)

Search the code for `TODO(client)`:

- [ ] Real logo (replace `Logo.astro`, `public/favicon.svg`, then `npm run og`)
- [ ] Confirm the integration list (`src/data/integrations.ts`)
- [ ] Confirm security claims (`src/pages/security.astro`, `SecurityBand.astro`)
- [ ] Contact emails, social links, founding year (`src/config/site.ts`)
- [ ] Legal pages reviewed by counsel
- [ ] Real product screenshots, customer logos and testimonials (none are faked)
- [ ] Form endpoint (`PUBLIC_FORM_ENDPOINT`), analytics, Google Search Console + Bing Webmaster submission of the sitemap

## Node / Astro version note

Pinned to **Astro 6.4.8** because the local Node is 22.19 (Astro 7 needs Node ≥ 22.23.4).
`npm audit` reports advisories for Astro < 7.4.7; the critical one affects AVIF image optimisation, which this site does not use, and the others mainly affect SSR. **Before production, upgrade Node (or set Node 24 on the host) and bump to Astro 7.4.14 + @astrojs/react 7.1.9**, then remove the `vite` override in `package.json`.

## Deploy

Any static host — Vercel, Netlify, Cloudflare Pages. Build command `npm run build`, output `dist/`. Set `SITE_URL` in the host's environment.
