# facundofranco.com

Personal website of **Facundo Franco** — founder of ScoutHalo. A fast, editorial
Next.js site built to grow into writing, speaking, and more over many years.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- No database, no auth, no CMS, no UI kit. Content is file-based **MDX**.
- Vanilla CSS design system in `styles/globals.css` (near-black / grey / cyan).
- Optimized fonts via `next/font`, images via `next/image`.
- Deployed on **Vercel**.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Project structure

```
app/(en)/        English routes (URLs unchanged: /, /about, …) + articles
app/es/          Spanish routes under /es, same slugs
views/           one shared view per page, rendered by both language trees
i18n/            all page copy, English and Spanish side by side
middleware.ts    remembered-language redirects + Spanish 404s
components/      shared UI + small client components (Reveal, Portrait, Header…)
content/writing/ articles as .mdx (drafts gitignored)
lib/             site constants, schema (JSON-LD), metadata, writing loader,
                 journey.ts (homepage timeline), media.ts (talks, TV, podcasts,
                 interviews and press on /media, plus speaking topics),
                 tv-interview.ts (the Hasta el Hueso TV excerpt: file,
                 still, measured duration, YouTube parts)
public/images/   images (portrait)
public/press/    press-kit downloads (ScoutHalo logo as PNG)
public/videos/   self-hosted videos (the TV excerpt, the product demo)
scripts/         og-cards.cjs — renders the social preview cards
styles/          globals.css — the design system
```

Most of the site is server-rendered. Only genuine interactions are client
components: the nav toggle, scroll reveals, portrait parallax, scroll progress,
and magnetic buttons. All respect `prefers-reduced-motion` and degrade with no JS.

## Calls to action

Every CTA is `components/Cta.tsx`: `primary` (solid cyan, ScoutHalo only),
`secondary` (outlined: other projects, external resources, contact) or
`tertiary` (text link, internal navigation). It adds the arrow itself: → on this
site, ↗ when leaving it. Labels for shared destinations are in `i18n/cta.ts`.

## Writing

Articles live in `content/writing/<slug>.mdx`. The URL is `/writing/<slug>`
(the filename, no extension). Frontmatter:

```yaml
---
title: "Title"
description: "One-line description used for SEO and the card."
category: "Category"
publishedAt: "2026-01-15"
updatedAt: "2026-01-20"   # optional
excerpt: "Short teaser."  # optional
featured: false
draft: false
---
```

Then write the body in Markdown/MDX.

The homepage Writing section is currently hidden. The article pipeline above
(loader, `/writing/<slug>` pages, sitemap entries, `BlogPosting` data) still
works; to show a list on the homepage again, restore `components/WritingSection.tsx`
from git history (commit `7924182`), render it in `app/page.tsx`, add Writing
back to `NAV` in `lib/site.ts`, and point the `/writing` redirect at `/#writing`.

### Adding an article

1. Create `content/writing/my-article.mdx` with the frontmatter above.
2. Write the body.
3. Keep `draft: true` while you work.

### Publishing

Set `draft: false` and add a real `publishedAt`. On the next deploy it is built at
`/writing/<slug>`, appears in the sitemap, and gets `BlogPosting` structured
data with the author referencing the canonical Person.

### Draft behavior

`draft: true` means the article is:

- never listed on the homepage,
- never in `sitemap.xml`,
- **not** built as a static page in production (the URL 404s — see
  `dynamicParams = false` in `app/writing/[slug]/page.tsx`),
- visible only in local `npm run dev` for preview.

Unfinished drafts are also gitignored so they never reach the public repo.

## Languages

The site is in English (default, at `/`) and Spanish (at `/es`).

- **Copy** lives in `i18n/<page>.ts(x)`, with `en` and `es` in one file. The
  Spanish object is typed from the English one, so a key missing in either
  language fails the build. Shared data with words in it (`NAV`, `journey.ts`,
  `media.ts`) uses `{ en, es }` pairs (`Localized` in `lib/i18n.ts`).
- **Pages** are written once in `views/<Name>Page.tsx` and take a `locale`.
  `app/(en)/<route>/page.tsx` and `app/es/<route>/page.tsx` are three-line
  wrappers.
- **Links** go through `href(locale, "/about")`, which adds `/es` when needed.
- **Adding a page:** write the view and its `i18n` file, add both wrappers,
  and add the route to `PAGE_UPDATED` in `lib/site.ts` (the sitemap reads it,
  and the middleware serves a Spanish 404 for any `/es` path not listed there).
  Add its social cards in both languages in `scripts/og-cards.cjs`.
- **Language choice:** on a first visit, a compact prompt (bottom-right on
  desktop, across the bottom on phones) offers English or Español
  (`components/LanguagePrompt.tsx`); the language switcher in the footer, under
  the bio, is always there. Choosing stores a `lang` cookie for a year, set in
  the browser and again by `app/api/lang` (Safari caps script-set cookies at
  seven days), and the middleware then sends that visitor to their language on
  every page; the prompt never returns. Closing the prompt (button, or Esc
  inside it) stores `lang=closed` for the browser session only: no redirects,
  and it asks again on a later visit. Articles (`/writing/…`) are English only and never
  redirect.
- **SEO:** each page has a canonical in its own language, `hreflang` links
  (en, es, x-default → English), `og:locale`, and both languages in
  `sitemap.xml`. The Person and Organization JSON-LD stays in English so it
  matches scouthalo.com.

## SEO

- Metadata via the Next.js Metadata API (`lib/metadata.ts`): each page passes
  its full title, description and path; canonical, Open Graph and X/Twitter
  tags follow from that.
- Social preview cards are static 1200×630 JPEGs next to each route
  (`opengraph-image.jpg` + `twitter-image.jpg`, with `.alt.txt`), rendered in
  the site's own fonts by `scripts/og-cards.cjs`. Articles generate theirs.
- Structured data via reusable helpers (`lib/schema.ts`): `WebSite`, one
  canonical `#facundo-franco` Person (the same @id scouthalo.com references)
  and the ScoutHalo `#organization` on the home page, a `ProfilePage` on
  `/about`, an `Article` on `/building-scouthalo`, and a `WebPage` on
  `/engineering`. Every figure on `/engineering` is founder-supplied (an internal
  repository audit, plus founder-reported timeline and agent count); change them
  only at the source, never round up. KYRON ONE and Sella are described as their
  own sites describe them; KYRON ONE's visuals are captures of kyron.one, and
  ScoutHalo's are the ones scouthalo.com publishes (keep the map credit). Sitemap dates come from
  `PAGE_UPDATED` in `lib/site.ts`; bump a page's date when its content changes.
  `sameAs` lists only the profiles the site links to (`SOCIALS` in `lib/site.ts`).
- **TV interview:** `/media/tv-interview-2026` (and `/es/…`) is the watch page
  for the self-hosted excerpt: a native player in the server HTML, no
  autoplay, a `VideoObject` linked to the Person by @id, `og:video`, and
  video + image entries in `sitemap.xml`. On `/media` the same excerpt shows
  as a plain `<img>` of its still (`/images/facundo-franco-tv-interview-2026.jpg`,
  kept at a fixed URL for Google Images) that turns into the player on click,
  so no video bytes load until then. Facts live in `lib/tv-interview.ts`,
  including `uploadDate`, the excerpt's first production deployment. To ship
  a new cut, give the file a new name (videos are cached for a week).
- `sitemap.xml` and `robots.txt` are generated (`app/sitemap.ts`, `app/robots.ts`).
- The home page (hero, 01 What I'm building, 02 The journey, 03 Now,
  04 Get in touch) plus `/about`, `/building-scouthalo`, `/engineering`, `/now`,
  `/media`, `/privacy` and any published article pages. Old URLs redirect in
  `next.config.mjs` (`/story → /building-scouthalo`, `/talks`, `/exposure → /media`,
  `/about.html → /about`; `/writing`, `/articles → /`).
  URLs have no trailing slash (`/about/` redirects to `/about`).

## Deployment

Push to GitHub; Vercel builds and deploys automatically. No extra config needed —
clean URLs, redirects, image optimization, and caching are handled by Next.js.
