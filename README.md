# Lala Mahendra Aggarwal Hospital — website

Public website (and, soon, an admin panel) for Lala Mahendra Aggarwal Hospital, built with Next.js 16 (App
Router), React 19, TypeScript, Tailwind CSS v4 and Motion. Contribution rules are in [`AGENTS.md`](AGENTS.md).

## Getting started

Requires Node 24 (`nvm use`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run check    # type-check + lint + format check
```

`dev` and `build` first run `scripts/resize-images.mjs`, which writes WebP size variants of `public/img/` into
`public/img/r/` (gitignored).

## Environment

Copy values into `.env.local` (never committed). For now only one variable is read:

| Variable               | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, sitemap, robots |

## Content

Until the admin panel lands, content lives in `src/data/site.ts` (hospital details, specialities, stats,
testimonials, FAQs …). Brand colours and fonts are tokens in `src/app/globals.css`; fonts load via `next/font` in
`src/app/layout.tsx`.

## Feature switches

`src/config/features.ts`:

| Flag          | Default | Effect                                                                |
| ------------- | ------- | --------------------------------------------------------------------- |
| `showDoctors` | `false` | `/doctors` page (404 while off) and sitemap entry; fed by HMIS later  |
| `showBooking` | `false` | Booking forms/buttons. When off, CTAs are Call / WhatsApp / Emergency |

## Pages

| Route           | Page                                                                                                        |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`             | Home (Assurance) — banner slider, "How can we help", centres, stats, facilities, quality, testimonials, FAQ |
| `/specialities` | All centres of excellence with deep links (`#cardiology`)                                                   |
| `/about`        | Mission, values, timeline                                                                                   |
| `/contact`      | Contact channels and map                                                                                    |
| `/doctors`      | Doctor directory (hidden until `showDoctors`)                                                               |

## Project structure

```
src/
├── app/                 # Routes: layout, (site)/ pages, not-found, sitemap, robots, globals.css
├── components/          # home/, layout/, pages/, site/, providers/, ui/ (shadcn), booking/, cards/
├── constants/           # Values: site links, SEO, brand, hero slider …
├── enums/               # String enums (routes, …)
├── types/               # Shared types
├── config/features.ts   # Feature switches
├── data/site.ts         # Content (moves to the database)
└── lib/                 # Helpers (cn, srcSet)
```
