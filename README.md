# Sanath Chinthamalla — Portfolio

A simple, scroll-animated personal portfolio built with Next.js and GSAP.

## Design concept

The site is built around a single visual metaphor drawn from Sanath's own work:
an ERP/CRM "workflow pipeline". A vertical line runs down the page connecting
each section as a numbered **stage**, with status nodes that light up amber
(active) or teal (done) as you scroll — mirroring the work-order status
tracking in the Fundsroom and FlowOps projects themselves.

## Stack

- Next.js 16 (App Router, TypeScript)
- GSAP + ScrollTrigger for scroll-based reveals and the pipeline fill
- Plain CSS (design tokens in `app/globals.css`) — no UI framework
- Fonts: Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (labels/tags)

## Editing your content

All real content lives in one file: **`content/data.ts`**

- `profile` — name, tagline, summary, email, LinkedIn, GitHub
- `skills` — the tag list shown in the Stack section
- `education` — degree, school, period
- `projects` — add/edit project entries here (id, status, name, description, stack, link)

Edit that file and every section on the page updates automatically.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
app/            layout.tsx (fonts + metadata), page.tsx (assembles sections), globals.css (all styling)
components/     Nav, Hero, Pipeline (the scroll spine), Section (stage wrapper),
                About, Skills, Education, Projects, Contact
content/        data.ts — all real content, edit here
```
