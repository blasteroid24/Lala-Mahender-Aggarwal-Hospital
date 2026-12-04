# Lala Mahendra Aggarwal Hospital — website

Public website (and, soon, an admin panel) for Lala Mahendra Aggarwal Hospital, built with Next.js 16 (App
Router), React 19, TypeScript, Tailwind CSS v4 and Motion. Contribution rules are in [`AGENTS.md`](AGENTS.md).

## Getting started

Requires Node 24 (`nvm use`) and Docker.

```bash
npm install
cp .env.example .env.development.local   # local defaults — matches docker-compose.yml
npm run infra:up                         # Postgres, SeaweedFS (S3 storage), Mailpit — and creates the bucket
npm run db:migrate && npm run db:seed    # tables + the site's content and images
npm run dev                              # http://localhost:3000
```

| Command               | What it does                                                            |
| --------------------- | ----------------------------------------------------------------------- |
| `npm run build`       | Production build (needs the database running); `npm start` serves it    |
| `npm run check`       | Type-check + lint + format check                                        |
| `npm run infra:down`  | Stop the local services (data is kept in Docker volumes)                |
| `npm run infra:reset` | Wipe the local services and start fresh: migrate + seed again           |
| `npm run db:generate` | Create a migration in `drizzle/` after changing `src/db/schema/`        |
| `npm run db:migrate`  | Apply pending migrations                                                |
| `npm run db:studio`   | Browse and edit the database in Drizzle Studio                          |
| `npm run db:seed`     | Fill an **empty** database (refuses to run when content already exists) |

Local services: Postgres on `localhost:5433`, storage at http://localhost:8333 (master UI :9333), Mailpit inbox at
http://localhost:8025.

## Environment

Every variable is listed in [`.env.example`](.env.example) and validated at startup by `src/env.ts` — the app
refuses to start if one is missing or invalid. Locally they live in `.env.development.local`, which `next dev`
reads before `.env.local`. `next build` / `next start` don't read it: export the values in your shell first
(`set -a; source .env.development.local; set +a`) or the build uses whatever is in `.env.local`.

## Content

All public content lives in Postgres and is read through cached loaders in `src/server/content/` (one per
section, each tagged with a `CacheTag`). Pages are prerendered; calling `revalidateContent(tag)` after a change
refreshes only the pages using that tag — no rebuild. Images are stored in S3-compatible storage (SeaweedFS
locally, Cloudflare R2 in production) with WebP size variants; the seed uploads them from `seed/images/`.

Brand colours and fonts are tokens in `src/app/globals.css`; fonts load via `next/font` in `src/app/layout.tsx`.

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
├── data/doctors.ts      # Placeholder doctors for the hidden /doctors page (real data comes from HMIS)
├── db/                  # Drizzle schema, client and seed data
├── schemas/             # Zod schemas shared by forms, server actions and loaders
├── server/              # Server-only: content loaders, storage, media, mail
├── env.ts               # Validated environment variables
└── lib/                 # Pure helpers (cn, contact links, rich text)
drizzle/                 # Generated SQL migrations (commit them)
seed/images/             # Source images uploaded by `npm run db:seed`
```
