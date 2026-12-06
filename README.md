# Lala Mahender Aggarwal Hospital — website

Public website and admin panel for Lala Mahender Aggarwal Hospital, built with Next.js 16 (App
Router), React 19, TypeScript, Tailwind CSS v4 and Motion. Contribution rules are in [`AGENTS.md`](AGENTS.md).

## Getting started

Requires Node 24 (`nvm use`), pnpm 10 (`corepack enable` picks the version pinned in `package.json`) and Docker.
Use pnpm, not npm — the lockfile is `pnpm-lock.yaml`.

```bash
pnpm install
cp .env.example .env.development.local   # local defaults — matches docker-compose.yml
pnpm infra:up                            # Postgres, SeaweedFS (S3 storage), Mailpit — and creates the bucket
# set BETTER_AUTH_SECRET in that file:   openssl rand -base64 32
pnpm db:migrate && pnpm db:seed          # tables + the site's content and images
pnpm admin:create you@example.com        # your local super admin (asks for a name and password)
pnpm dev                                 # http://localhost:3000 — the panel is at /admin
```

| Command             | What it does                                                            |
| ------------------- | ----------------------------------------------------------------------- |
| `pnpm build`        | Production build (needs the database running); `pnpm start` serves it   |
| `pnpm check`        | Type-check + lint + format check + unit tests                           |
| `pnpm test`         | Unit tests (Vitest)                                                     |
| `pnpm admin:create` | Create the first super admin — see [Admin accounts](#admin-accounts)    |
| `pnpm infra:down`   | Stop the local services (data is kept in Docker volumes)                |
| `pnpm infra:reset`  | Wipe the local services and start fresh: migrate + seed again           |
| `pnpm db:generate`  | Create a migration in `drizzle/` after changing `src/db/schema/`        |
| `pnpm db:migrate`   | Apply pending migrations                                                |
| `pnpm db:studio`    | Browse and edit the database in Drizzle Studio                          |
| `pnpm db:seed`      | Fill an **empty** database (refuses to run when content already exists) |

Local services: Postgres on `localhost:5433`, storage at http://localhost:8333 (master UI :9333), Mailpit inbox at
http://localhost:8025.

## Environment

Every variable is listed in [`.env.example`](.env.example) and validated at startup by `src/env.ts` — the app
refuses to start if one is missing or invalid. Locally they live in `.env.development.local`, which `next dev`
reads before `.env.local`. `next build` / `next start` don't read it: export the values in your shell first
(`set -a; source .env.development.local; set +a`) or the build uses whatever is in `.env.local`.

### Local vs production (`APP_ENV`)

`APP_ENV` says where the app runs. It is separate from `NODE_ENV`, which Next.js sets on its own (`dev` →
development, `build`/`start` → production) and which scripts run through `tsx` don't get.

| `APP_ENV`             | Where                         | Differences                                                          |
| --------------------- | ----------------------------- | -------------------------------------------------------------------- |
| `development`         | Your machine (`.env.example`) | No 2FA for super admins, `pnpm admin:create` makes an admin directly |
| unset or `production` | Vercel                        | Everything on                                                        |

`APP_ENV=development` is refused unless `DATABASE_URL` points at localhost, so it can't switch off 2FA in
production by mistake. Locally, every email (invites, password resets) lands in Mailpit at http://localhost:8025 —
no Resend account is needed.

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

### Google indexing

`/sitemap.xml` lists every public page (a hidden page drops out with its feature switch) and `/robots.txt` points to
it, keeping crawlers out of `/admin`, `/preview` and `/api/auth`. Each page names its canonical URL, and admin and
preview pages are `noindex`. All of these start with `NEXT_PUBLIC_SITE_URL`, which production refuses to start
without (or with localhost).

To go live in [Google Search Console](https://search.google.com/search-console):

1. Add a **Domain** property and verify it with the DNS TXT record Google gives you (covers `www` and every
   subdomain). Using the **URL prefix** property with the "HTML tag" method instead? Put the tag's `content` value in
   `GOOGLE_SITE_VERIFICATION` and redeploy.
2. Under **Sitemaps**, submit `sitemap.xml`.
3. Pick one host (`www.` or bare) and redirect the other to it at the hosting/DNS level, matching
   `NEXT_PUBLIC_SITE_URL`.

## Admin panel

`/admin` has its own root layout and stylesheet (`src/app/admin/admin.css`), so none of its CSS/JS reaches the public
site. Glass design, dark by default; the top-bar button switches light/dark in one click (the new theme spreads from
the button across the page) and the choice is remembered in the browser, collapsible icon-rail sidebar,
drawer on mobile.

| Route                                                                   | Screen                                                   |
| ----------------------------------------------------------------------- | -------------------------------------------------------- |
| `/admin`                                                                | Home — Edit website, quick tasks, unpublished count      |
| `/admin/editor?page=…&target=…`                                         | Edit website — click a part, save drafts, Publish        |
| `/admin/media`                                                          | Photos — the image library                               |
| `/admin/users`                                                          | Users — invite, change access, deactivate (super admins) |
| `/admin/activity`                                                       | Activity log — filter by person, section and date        |
| `/admin/profile`                                                        | Your account — password, two-step sign-in                |
| `/admin/login`, `/accept-invite`, `/forgot-password`, `/reset-password` | Sign-in screens                                          |
| `/admin/two-factor`, `/admin/two-factor/setup`                          | Authenticator code at sign-in; enrolment                 |

Every content change is a draft until someone publishes it from the editor. Old `/admin/pages/…` and
`/admin/hospital-details` links redirect to the matching part of the editor.

The overview counts what the website shows right now (straight from the content tables) and shows the site switches
from `src/config/features.ts`.
Every save is live within seconds (the public pages' cache tags are revalidated; no rebuild) and kept in History —
the last 10 versions of each item or setting, with a diff against what's live and one-click restore. Images are
uploaded straight from the browser to storage, then checked and resized on the server.
Sections a user can't open are hidden.

### Admin accounts

Sign-in is Better Auth (email + password, no public sign-up). Each user has a role preset — Super admin, Admin,
Editor, Viewer — that fills a per-section permission grid (No access / View / Edit), which super admins can then
adjust. Only super admins manage users. Changes apply on the user's next request; deactivating signs them out.
Every change is recorded in the activity log.

- **First super admin.** Locally: `pnpm admin:create you@example.com` asks for a name and password. In production
  (`APP_ENV` not `development`) the same command emails a set-up link instead, or set `SUPER_ADMIN_EMAIL` and use
  "Send me a set-up link" on `/admin/login` (shown only while no active super admin exists).
- **Everyone else** is invited from `/admin/users`: a single-use link valid for 48 hours (resend or revoke from the
  row menu).
- **Two-step sign-in** (authenticator app + 10 backup codes) is required for super admins in production and
  optional for everyone else (`/admin/profile`).
- **Forgotten password:** `/admin/forgot-password` emails a 1-hour link; resetting signs out every other device.
- Sign-in, reset and code checks are rate-limited per IP, and errors never say whether an email has an account.

Emails are React Email templates in `src/emails/`, sent through Resend in production (`MAIL_DRIVER=resend`) and
Mailpit locally.

## Testing

```bash
pnpm test                 # unit tests (Vitest): permissions, schemas, phone numbers, slugs, security headers
pnpm exec playwright install chromium   # once
E2E_ADMIN_EMAIL=… E2E_ADMIN_PASSWORD=… pnpm e2e   # end-to-end + accessibility (needs pnpm infra:up and pnpm dev)
```

`pnpm e2e` covers the invite → set password → edit → website journey (emails are read from Mailpit), password-reset
and deactivation sign-out, permission denial, image upload, the security headers, that no admin code loads on the
public site, and an axe WCAG 2.1 AA audit of the public pages and the admin in both themes. It clears the local
rate-limit counters first and refuses to run unless `APP_ENV=development`. Afterwards (pass or fail) it removes
everything the run created — the `e2e-…@lmah.local` users, test images and their files, and the activity, versions
and drafts written during the run (`pnpm e2e:cleanup` does the same by hand).

## Security and recovery

- Security headers (CSP, HSTS, framing, referrer, permissions) are set in `src/lib/security-headers.ts`; the admin is
  also sent `X-Robots-Tag: noindex`.
- Sign-in, password reset and two-step codes are rate-limited by Better Auth; invite acceptance, the set-up link and
  uploads by the app (`src/server/rate-limit.ts`). Limits are stored in the database, so they hold across servers.
- Server errors are logged as one JSON line tagged `server-error` (Vercel → Logs). The error page shows the same
  reference number.
- **Database**: restore with Neon point-in-time restore (Neon console → Branches → Restore, or restore to a new
  branch and point `DATABASE_URL` at it). Check the project's history-retention window in stage 7.
- **Content mistakes**: every content item keeps its last 10 versions — use History in the editor to restore.
- **Images**: deleted images stay in the media bin for 30 days and can be restored from Photos → Bin. Image files are
  never overwritten in place (new files get new names), so a restored database row still finds its files.

## Project structure

```
src/
├── app/                 # (site)/ and admin/ (two root layouts), global-not-found, sitemap, robots, fonts, CSS
├── components/          # home/, layout/, pages/, site/, providers/, booking/, cards/, admin/, ui/ (shadcn)
├── constants/           # Values: site links, SEO, brand, hero slider …
├── enums/               # String enums (routes, …)
├── types/               # Shared types
├── config/features.ts   # Feature switches
├── data/doctors.ts      # Placeholder doctors for the hidden /doctors page (real data comes from HMIS)
├── db/                  # Drizzle schema, client and seed data
├── schemas/             # Zod schemas shared by forms, server actions and loaders
├── server/              # Server-only: content loaders, storage, media, mail, auth, admin data, server actions
├── emails/              # React Email templates (invite, password reset, access changed, deactivated)
├── env.ts               # Validated environment variables
└── lib/                 # Pure helpers (cn, contact links, rich text, permissions) + their unit tests
drizzle/                 # Generated SQL migrations (commit them)
seed/images/             # Source images uploaded by `pnpm db:seed`
scripts/admin-create.ts  # `pnpm admin:create`
```
