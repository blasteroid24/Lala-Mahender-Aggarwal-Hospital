# AGENTS.md

Rules for anyone — human or AI agent — writing code in this repository. Read this before making changes.
These rules are **mandatory**. If a rule blocks you, stop and ask instead of working around it.

## Project at a glance

Website for **Lala Mahendra Aggarwal Hospital**: Next.js 16 (App Router, Turbopack) + React 19 + TypeScript,
Tailwind CSS v4, Motion, shadcn/ui (admin), Drizzle + Postgres, S3-compatible storage. Content lives in the database
and public pages are prerendered from cached loaders; an admin panel at `/admin` is being added (plan in the local,
gitignored `docs/plan/`). Local setup needs Docker — see the README. Use **pnpm**, never npm (lockfile:
`pnpm-lock.yaml`).

| Command                     | What it does                                                            |
| --------------------------- | ----------------------------------------------------------------------- |
| `pnpm dev`                  | Dev server on http://localhost:3000                                     |
| `pnpm build`                | Production build (`next build`); `pnpm start` serves it                 |
| `pnpm check`                | Type-check + lint + format check + tests — **must pass before handoff** |
| `pnpm test`                 | Unit tests (Vitest, `src/**/*.test.ts`)                                 |
| `pnpm format`               | Format everything with Prettier                                         |
| `pnpm lint:fix`             | Auto-fix ESLint issues                                                  |
| `pnpm infra:up`             | Start Postgres, SeaweedFS and Mailpit (Docker)                          |
| `pnpm db:*`                 | `generate`, `migrate`, `studio`, `seed` — see the README                |
| `pnpm admin:create <email>` | First super admin (see the README)                                      |

## Folder structure

```
src/
├── constants/        # ALL constant values: content, URLs, routes, config numbers, reusable class sets
├── enums/            # ALL enums (string enums) — one file per domain
├── types/            # ALL shared types/interfaces — one file per domain/source file
├── config/           # Feature flags (features.ts)
├── app/              # Next.js App Router — routing files only (layout, page, not-found, sitemap, robots)
│   ├── (site)/       # Public site — its own ROOT layout (<html>, globals.css, header/footer) + one folder per route
│   ├── admin/        # Admin panel — its own ROOT layout (<html>, admin.css, theme); (panel)/ = shell, (auth)/ = sign-in
│   ├── global-not-found.tsx  # 404 for unmatched URLs (there is no shared root layout)
│   ├── fonts.ts      # next/font definitions shared by both root layouts
│   ├── brand-palette.css  # navy/coral tokens imported by both stylesheets
│   └── globals.css   # Public-site Tailwind tokens + base styles (admin tokens are in admin/admin.css)
├── components/
│   ├── ui/           # shadcn/ui primitives (base-nova / Base UI), restyled with the admin glass tokens
│   ├── admin/        # Admin building blocks: shell/, data-table/, users/, overview/, auth/, ui-kit/ …
│   ├── site/         # Public-site building blocks: Reveal, Counter, Accordion, PageHero, Logo …
│   ├── layout/       # SiteHeader, SiteFooter
│   ├── home/         # Homepage sections
│   ├── pages/        # Inner-page bodies rendered by app/(site)/*/page.tsx
│   ├── providers/    # Client providers (MotionProvider …)
│   ├── booking/      # Booking flow (hidden while features.showBooking is false)
│   └── cards/        # Card components
├── db/               # Drizzle schema (schema/), client (index.ts), seed data (seed/)
├── schemas/          # Zod schemas — shared by admin forms, server actions and loaders
├── server/           # Server-only code: content/ loaders, storage/, media/, mail/, auth/, admin/ (data access),
│                     #   actions/ ('use server' — every action starts with a require… helper)
├── emails/           # React Email templates (sent through server/mail/templates.tsx)
├── env.ts            # Environment variables, validated at startup
├── hooks/            # Client hooks (use-mobile, use-sign-out, use-admin-action)
├── lib/              # Pure helpers (no JSX content, no side effects at import); unit tests sit next to them
└── data/             # doctors.ts — placeholder doctors until HMIS
```

## Data rules

- **Content comes from the database, never from constants.** Pages (server components) call loaders in
  `src/server/content/` and pass plain typed props down; components never query the database.
- Every loader uses `'use cache'` + `cacheLife('max')` + `cacheTag(CacheTag.…)`. A loader that resolves images also
  tags `CacheTag.Media`. Every mutation calls `revalidateContent(...tags)` for what it changed.
- Cached functions must return plain serialisable data (no functions, no class instances).
- Schema changes: edit `src/db/schema/`, then `pnpm db:generate` and commit the new file in `drizzle/`.
  Never edit an applied migration.
- Settings rows are JSONB validated by `settingSchemas` in `src/schemas/settings.ts`, on write and on read.
- Files under `src/server/` and `src/db/` import `'server-only'`. Scripts run with
  `tsx --conditions=react-server` so they can import them.
- Images: render `ImageAsset` (`src`, `srcSet`, `width`, `height`, `alt`) from a loader with a plain `<img>`.

## Admin panel rules

- Admin code lives in its own folders: `components/admin/`, `constants/admin/`, `types/admin/`, `enums/admin.ts`.
  Keep it there — `globals.css` excludes those folders, so admin classes never reach the public CSS.
- The glass look (D-020) is **admin only**. Use the admin tokens (`bg-card`, `text-muted-foreground`, `glass`,
  `bg-glass-1/2/3`, `shadow-glass`, `text-success/warning/destructive` …), not the raw `navy-*`/`coral-*` palette,
  which doesn't switch with the theme. Every text/surface pair must stay ≥ 4.5:1 in both themes.
- Build screens from `SectionCard`, `StatusPill`, `DataTable`, `FormField`, `ConfirmDialog`,
  `EmptyState` … — check new pieces on `/admin/ui-kit` in light and dark (that page 404s unless `APP_ENV=development`).
- Website content is edited only in the visual editor (D-050): sidebar Home · Edit website · Photos · People ▸. New
  editable content becomes a part of a page (an `EditTarget`, see the visual-editor bullet below) — not a new screen
  or sidebar item. Every change is a draft until Publish; there are no live-save actions. Old `/admin/pages/…` and
  `/admin/hospital-details` URLs redirect via `LEGACY_ADMIN_REDIRECTS` (`src/constants/admin/editor-routes.ts`,
  relative imports only — next.config loads it). Write copy for a non-technical owner ("showing on the website",
  not "active"/"live").
- Admin motion: screens settle in via `app/admin/(panel)/template.tsx`; lists that appear use `admin-stagger`; the
  sidebar's hover / current-page pills glide (`NavHighlight`, motion `layoutId`); tabs have a sliding indicator; Home
  is a greeting + a dock whose tiles spring menus up (`DockMenu`). Keep it springy and short, use the `m` components
  (LazyMotion strict) or CSS in `admin.css`, and never leave a transform on a wrapper (`backwards` fill), or fixed /
  sticky children break. Reduced-motion turns it all off.
- Add a screen (rare): add its `AdminRoute` and an `ADMIN_NAV` link (title + description shown in the top bar, the
  modules that open it); put the page in `app/admin/(panel)/<path>/page.tsx` with `title: adminPageTitle(route)`.
- **Every admin page and server action checks access itself** with the helpers in `src/server/auth/session.ts`:
  pages call `requireAdmin` / `requirePermission(module, level)` / `requireSuperAdmin` (redirect or 403), actions
  call `requireActionAdmin` / `requireActionPermission(module, level)` / `requireActionSuperAdmin`. `proxy.ts` only redirects signed-out visitors and hiding a
  button is not security (D-013). Record changes with `logActivity` in the same transaction.
- Panel pages read the session inside their own `<Suspense fallback={<PanelSkeleton />}>` (a sync `page.tsx`
  wrapping an async `…Content` component) — otherwise client navigations block and dev logs a Cache Components error.
- Form field ids are unique per form (`AUTH_FORM_IDS.login.email` …): Next keeps the previous screen mounted but
  hidden, so a shared id would point a label at the hidden form.
- Local-only behaviour (skipped 2FA, direct admin creation, dev tools) goes through `APP_ENV_POLICY` in
  `src/server/app-env.ts` — never `process.env.NODE_ENV` (D-044).
- Screen composition: one main card per screen (`glass glass-hero`), at most one filled `accent-card`, everything
  else plain glass. Progress uses `ProgressMeter` (solid fill + striped remainder). Menus, selects and dialogs are
  frosted automatically (see the `[data-slot=…]` rule in `admin.css`) — don't give them solid backgrounds.
- Admin look (D-050): icy slate. Everything sits over `AdminBackdrop` (a Blender render of the emblem in
  `public/brand/backdrop/`, one per theme, served outside `/admin` so the auth proxy never sees it). Keep panel
  backgrounds translucent token colours — never an opaque fill that hides the render — and check contrast with the
  a11y e2e in both themes. The sign-in intro is CSS only: `queueAdminIntro()` after a successful sign-in,
  `AdminIntro` marks `<html data-intro>`, and anything with `data-intro-item` (or a direct child of
  `data-intro-content`) comes forward from depth. Intro animations use `backwards` fill, never `both` — a held end
  state stops the glass blurring.
- Content editors: lists use `ListEditor` + an entry in `LIST_CONFIG` (`src/server/admin/content/lists.ts`: module,
  cache tags, schema, row ↔ form mapping); settings use `SettingCard` + `SETTING_CONFIG`. Writes go through the
  actions in `src/server/actions/content.ts`, which check permission, record a version and revalidate — don't write
  content tables from anywhere else. Image fields use `ImageField` (picker + upload), never a URL input.
- Drafts + Publish (D-050): `src/server/actions/drafts.ts` saves changes to `content_drafts` (shared by all admins,
  one row per item / setting / list order); `publishDrafts` re-validates and writes them through the same
  `apply*` functions as a direct save (`src/server/admin/content/apply.ts`) in one transaction. Any new kind of
  content write goes in `apply.ts` so both paths stay identical. Overlay / conflict / publish-order logic is pure
  (`src/lib/drafts.ts`, unit-tested); `loadListWithDrafts` / `loadSettingWithDraft` give the preview's data.
- Visual editor (D-050): public pages are composed from a `ContentSource` (`src/server/content/source.ts`):
  the website passes `liveSource` (cached getters), the signed-in preview route `src/app/(preview)` passes
  `draftSource` (drafts applied, uncached) — never branch public routes on drafts. New page parts get an
  `EditRegion` (only renders when `marks` is passed), an `EditTarget` + entry in `EDIT_TARGETS`
  (`src/constants/admin/visual-editor.ts`) and a case in `TargetEditors`. Content editors must call actions via
  `useContentActions()` (the draft actions).
- Base UI primitives take `render={<Link … />}` instead of `asChild`.
- shadcn's CLI writes `import { cn } from "cn"` with this config — change it to `@/lib/utils` and don't install `cn`.
- Prettier sorts admin classes against `admin.css` (override in `.prettierrc.json`).

## Server, security and caching rules (stages 2–6)

- **Server actions**: validate every input with zod (`safeParse`, even plain ids and enums), then check the session
  and permission, then touch the database. Never trust a value the browser sends for a storage key, a module or a
  user id. Actions reachable before sign-in, and uploads, count against `withinRateLimit` (`src/server/rate-limit.ts`,
  limits in `ACTION_RATE_LIMITS`); Better Auth limits its own endpoints (`AUTH_RATE_LIMIT`).
- **Links from content**: site paths use `sitePathSchema` (one leading "/", never "//" or "/\\"), web links use
  `z.httpUrl()` — `z.url()` also accepts `javascript:`. Rich text is rendered by `RichText`, which re-checks every
  link; never use `dangerouslySetInnerHTML` for stored content.
- **Uploads**: presigned PUTs sign the declared size; the server checks the stored size (HEAD) before downloading,
  sniffs the real format with sharp and re-encodes it. No SVG.
- **Headers**: CSP, HSTS and friends come from `src/lib/security-headers.ts` (D-049). A new external origin (embed,
  font, analytics) must be added there, with a reason — otherwise the browser blocks it.
- **Caching**: public pages are static (`'use cache'` + tags, refreshed by `revalidateContent`). Don't add a
  `loading.tsx` or a `<Suspense>` around public page content — the static HTML would show the fallback first (layout
  shift). Admin screens are reused from the router cache for `ADMIN_TAB_CACHE_SECONDS`; every action that changes
  data must call `refresh()` (or revalidate a tag) so the cached screens are dropped.
- Code that reads the clock or randomness during a request (sessions, tokens) runs after `await io()`
  (`next/cache`), so Cache Components never tries to prerender it.
- **Client components**: memoise what's passed to memoised children, context values and effect dependencies
  (`useCallback` / `useMemo`), and wrap rows rendered in long lists in `memo` (`ListRow`, `MediaTile`,
  `UserRowActions`). Don't wrap everything — inline handlers on plain elements are fine.
- **Errors**: `error.tsx` exists for the site, the admin and the panel, plus `global-error.tsx`; uncaught server errors
  are logged as one JSON line by `src/instrumentation.ts` (tag `server-error`, the digest matches the "Reference" on
  the error page).
- **Tests**: `pnpm test` (Vitest, pure logic and schemas) and `pnpm e2e` (Playwright + axe against `pnpm dev` and the
  local Docker services; set `E2E_ADMIN_EMAIL` / `E2E_ADMIN_PASSWORD`). `pnpm e2e` removes its own data afterwards:
  new test users must use `testEmail()`, test images an `e2e-` name. New screens and public pages go into the
  axe lists in `e2e/a11y.spec.ts` (both admin themes). Selectors use the copy constants, not literal text.

## Rule 1 — No magic strings or magic numbers

A "magic" value is any literal whose meaning isn't obvious on its own, or that appears in more than one place.
**Every** such value lives in `src/constants/` (values) or `src/enums/` (fixed sets of options).

This includes: URLs, routes and hashes (`'/about'`, `'#faq'`), phone numbers, emails, user-visible copy
(headings, button labels, `aria-label`s, `alt` text), localStorage keys, event names, keyboard keys,
breakpoints, durations/delays, limits, IDs and slugs, status/variant names, and any number other than an
obvious `0`, `1` or `-1`.

```tsx
// ❌ Wrong
<Link href="/about">About us</Link>
setTimeout(next, 6000)
if (variant === 'primary') { … }

// ✅ Right
<Link href={AppRoute.About}>{NAV_LABELS.about}</Link>
setTimeout(next, HERO_SLIDE_INTERVAL_MS)
if (variant === ButtonVariant.Primary) { … }
```

**Allowed inline** (not magic):

- Tailwind `className` strings. If the **same** class set is used in more than one place, move it to a
  constant (see `outlineBtn` / `btnCoral` in `src/constants/site.ts`) or a component.
- Import paths, `key` props built from data, test descriptions, and `console.warn/error` developer messages.
- CSS in `src/app/globals.css`.

### Constants (`src/constants/`)

- One file per domain, named after it: `routes.ts`, `contact.ts`, `navigation.ts`, `home.ts`, `seo.ts`, `ui.ts` …
- Naming: `SCREAMING_SNAKE_CASE` for primitive values (`HERO_SLIDE_INTERVAL_MS`, `MAX_FAQ_ITEMS`);
  `SCREAMING_SNAKE_CASE` or `camelCase` for objects/arrays of content — be consistent within a file.
- Include the unit in the name when there is one: `_MS`, `_PX`, `_PERCENT`.
- Type every exported constant with a type from `src/types/` (or `as const` for literal tables).
- Constants are data only — no JSX, no functions with side effects.
- Placeholder content (names, numbers, testimonials) must be marked with a `// PLACEHOLDER` comment until the
  client confirms it.

## Rule 2 — Enums instead of string literals

Whenever a value is one of a fixed set of options, use an **enum** from `src/enums/<domain>.ts`.

```ts
// src/enums/routes.ts
export enum AppRoute {
  Home = '/',
  About = '/about',
  Specialities = '/specialities',
  Contact = '/contact',
}

// src/enums/ui.ts
export enum ButtonVariant {
  Primary = 'primary',
  Outline = 'outline',
}
```

- Always **string enums** with explicit values. Never numeric enums, never `const enum` (breaks with
  `isolatedModules`).
- Enum names are `PascalCase` singular (`AppRoute`, not `Routes`); members are `PascalCase`.
- Do not use string-literal unions (`'primary' | 'outline'`) for option sets — use the enum.
- Compare with the enum member, never with the raw string.

## Rule 3 — Types live in `src/types/`

- **Default:** every type and interface goes in `src/types/<file-name>.ts`, named after the module or domain it
  belongs to. Types for `src/components/home/Centres.tsx` → `src/types/centres.ts`; types for contact data →
  `src/types/contact.ts`.
- Component props are named `<Component>Props` (e.g. `CentresProps`) and also live in `src/types/`.
- **Inline only when genuinely needed**: a small, non-exported helper type used in exactly one place in one file
  (e.g. a local reducer state). If it is exported, reused, or more than a few fields — it goes in `src/types/`.
- Always `import type { … }` for types.
- Prefer `type` for unions/compositions and object shapes; use `interface` only when extension is needed.
  Be consistent within a file.
- No `any`. Use `unknown` and narrow it. No non-null `!` unless the value is guaranteed (e.g. the root element).

## Rule 4 — Clean, readable code

- **Formatting is automatic** — Prettier (`.prettierrc.json`) owns all formatting, including Tailwind class
  order. Never hand-format against it. Run `pnpm format` before finishing.
- **Small units.** A component file should do one thing; if it passes ~150 lines or has several sections,
  split it. Functions do one job; extract a helper when logic needs a comment to explain _what_ it does.
- **Naming.** Components `PascalCase` (file name = component name), hooks `useX`, helpers `camelCase` verbs
  (`formatPhone`, `buildSrcSet`), booleans `is/has/should` (`isOpen`, `hasError`). No abbreviations except
  well-known ones (`url`, `id`, `faq`).
- **Imports.** Use the `@/` alias for anything outside the current folder; relative `./` only for siblings.
  No unused imports or variables.
- **No dead code.** No commented-out code, no unused exports, no `console.log`. Hidden features use flags in
  `src/config/features.ts`, not comments.
- **Comments explain _why_, not _what_.** Add a short JSDoc on exported components/helpers whose purpose
  isn't obvious from the name.
- **Early returns** over nested `if`s. `===` only. `const` by default.
- **No duplication.** If you copy a block a second time, extract a component, helper or constant.

## React & styling

- Function components only. Keep state as local as possible; derive values instead of syncing state.
- Effects only for real side effects (timers, subscriptions, DOM APIs) and always clean them up.
- **Server components by default.** Add `'use client'` only to components that need state, effects, event
  handlers, browser APIs or Motion — and keep them as small/leafy as possible.
- `app/` files stay thin: they export `metadata` (from `src/constants/seo.ts`) and render a component.
- Client components render on the server too: no `window`/`document`/`localStorage`/`Date.now()`/random values
  during render — use them inside effects.
- Style with Tailwind utilities and the theme tokens in `src/app/globals.css` (`navy-*`, `coral-*`, font tokens).
  **No hex colours or arbitrary colour values in components** — add a token to `globals.css` instead.
- Merge conditional classes with `cn()` from `@/lib/utils`.
- Use `next/link` `<Link>` for internal routes (including homepage anchors via `homeSectionHref()`), `<a>` for
  `tel:`, `mailto:` and external links. Navigate in code with `useRouter` from `next/navigation`.
  External links get `target="_blank" rel="noreferrer"`.
- Icons come from `lucide-react`.

## Accessibility & performance

- Semantic HTML (`header`, `nav`, `main`, `section` with a heading, `footer`), one `h1` per page.
- Every interactive element is keyboard-reachable with a visible focus state; icon-only buttons have an
  `aria-label` (from constants).
- Every `<img>` has meaningful `alt` (or `alt=""` if decorative), explicit `width`/`height`, and
  `loading="lazy"` when below the fold. Images come from loaders as `ImageAsset` (WebP variants in storage).
- Text contrast must meet WCAG AA.
- Respect `prefers-reduced-motion` (`MotionProvider` sets `MotionConfig reducedMotion="user"`).
- Use `m.*` components (not `motion.*`) — `LazyMotion strict` loads animation features lazily.
- Fonts come from `next/font` in `src/app/fonts.ts` — never add font `<link>`s or `@import`s.

## Product rules (from the client)

- **Light, calm, trustworthy look** only — no dark themes, no saffron-orange as a main colour.
- **No scroll gimmicks**: no pinned/horizontal scroll, scroll-scrubbed text, marquees, glassmorphism.
  (Glassmorphism is allowed **only** in the admin panel.)
  Simple scrolling with gentle fade-ins at most.
- **No online booking, no prices, no doctor listings** until the HMIS integration lands. Keep
  `features.showBooking` and `features.showDoctors` set to `false` unless told otherwise. Calls-to-action are
  Call / WhatsApp / Emergency / Directions.
- The homepage design is **Template 3 · Assurance** (navy + coral, Montserrat) in `src/components/home/`.
  New pages and sections should match it.

## Brand / logo

- **Hospital name.** Full name: **Lala Mahendra Aggarwal Hospital** (`branding.name`). Short name: **LMAH Hospital**
  (`branding.shortName`), from the Branding setting. Never type either name in a component — pass it in from
  `getSetting(SettingKey.Branding)` / `getSiteSettings()`.
  - Use the **full name** where there is room and it matters: page `<title>`/meta, desktop header, footer,
    copyright line, About page intro.
  - Use the **short name** everywhere space is tight or the name repeats: mobile header, buttons, section labels,
    `aria-label`s, FAQs and body copy after the first mention.
- The official logo source is `public/logo.jpeg`. Web-ready derivatives live in `public/brand/`
  (`emblem.webp`, `favicon-48.png`, `apple-touch-icon.png`); paths are in `src/constants/brand.ts`.
- Always render the logo through `LogoMark` in `src/components/site/Logo.tsx` (pass `settings.logoSrc` on the public
  site, so an uploaded logo replaces the built-in one) — never draw placeholder or SVG logos. On dark backgrounds the emblem sits on a white tile.

## Adding a route

1. Add the path to the `AppRoute` enum (`src/enums/routes.ts`) — this also adds it to the sitemap.
2. Add its title/description to `PAGE_META` in `src/constants/seo.ts`.
3. Put the page body in `src/components/pages/<Name>Page.tsx`.
4. Create `src/app/(site)/<path>/page.tsx` that exports `metadata` and renders the page component.

Admin screens: see "Admin panel rules" above.

## Existing code

Some older code (notably `src/components/home/` and `src/components/pages/`) predates these rules and still has inline
strings and types. **When you touch a file, bring the parts you change up to these rules.** Do not start a
repo-wide refactor unless asked.

## Before you hand off

1. `pnpm format`
2. `pnpm check` — type-check, lint and format check must all pass.
3. `pnpm build` when you changed routes, layouts, config or `globals.css`.
4. Don't commit or push unless asked. Never commit `.env*` files or secrets.

## Agent skills

- Skill folders are **local only** and gitignored: `.agents/`, `.claude/skills/` (and `.claude/settings.local.json`).
  Never commit them or remove them from `.gitignore`.
- The only skills file that is committed is `skills-lock.json` at the repo root — keep it up to date when you
  add or remove a skill.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
