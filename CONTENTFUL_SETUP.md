# Wiring this wireframe to Contentful

This project now pulls Hero, Services, and Case studies content from
Contentful if it's configured, and silently falls back to the original
hardcoded content otherwise. Team and Contact sections are untouched
for this PoC — same pattern can be applied to them later.

## 1. Add content types in Contentful

Create three content types (Content model > Add content type):

### hero (single entry — only the first published one is used)
| Field ID          | Type       |
|--------------------|------------|
| eyebrow            | Short text |
| headline           | Short text |
| highlightWord      | Short text |
| description        | Long text  |
| primaryCtaLabel    | Short text |
| secondaryCtaLabel  | Short text |

### service (one entry per service — order matches Contentful's entry order)
| Field ID     | Type       |
|--------------|------------|
| number       | Short text | (e.g. "01")
| title        | Short text |
| description  | Long text  |

### caseStudy (one entry per case study)
| Field ID   | Type       |
|------------|------------|
| client     | Short text |
| category   | Short text |
| result     | Short text |
| year       | Short text |
| imageUrl   | Short text | (paste a full image URL — Unsplash or an uploaded Contentful asset URL both work)

### blogPost (one entry per post — shown newest first on /blog)
| Field ID          | Type       |
|--------------------|------------|
| title              | Short text |
| slug               | Short text | (used in the URL, e.g. `why-we-love-contentful` → `/blog/why-we-love-contentful`)
| excerpt            | Long text  | (short summary shown on listing cards)
| body               | Rich text  | (the full post content)
| featuredImageUrl   | Short text | (paste a full image URL, same as caseStudy.imageUrl)
| publishDate        | Date       |
| author             | Short text |
| authorRole         | Short text | (e.g. "Head of Analytics")
| authorImageUrl     | Short text | (headshot image URL)
| category           | Short text | (one of: Strategy, Paid Media, SEO, Creative, Analytics — used for the filter bar)
| readTime           | Short text | (e.g. "8 min")
| featured           | Boolean    | (mark exactly one post as `true` to show it as the hero/featured post on /blog)

Publish at least one hero entry, a few service entries, and a few case study
entries — unpublished entries won't show up via the Delivery API.

## 2. Add your credentials

Copy `.env.example` to `.env` and fill in:
- `VITE_CONTENTFUL_SPACE_ID` — from Settings > API keys
- `VITE_CONTENTFUL_ACCESS_TOKEN` — the Content Delivery API token (not the Content Management token)
- `VITE_CONTENTFUL_ENVIRONMENT` — usually `master`, sometimes `main` on newer spaces

## 3. Run it

```
pnpm install
pnpm dev
```

Open the local URL it gives you. Look at the bottom-right corner badge:
- Green "Content: live from Contentful" = it worked
- Amber "Content: fallback" = Contentful wasn't reachable/configured, and you're seeing the original hardcoded content

## 4. Demoing the point

With the app running, edit a service description or a case study result
directly in Contentful, publish it, then refresh the browser tab — the
change appears with no code change and no redeploy. That's the whole
argument for the CMS path in one demo.

## 5. Blog

Blog posts live at `/blog` (listing) and `/blog/:slug` (individual post),
powered by the `blogPost` content type above. Publish a post in Contentful
and it appears on `/blog` automatically — no code change needed.

If deploying to Vercel, `vercel.json` already includes the rewrite rule
these client-side routes need so `/blog/some-post` doesn't 404 on refresh.

