# AGENTS.md

Rules for anyone — human or AI agent — writing code in this repository. Read this before making changes.
These rules are **mandatory**. If a rule blocks you, stop and ask instead of working around it.

## Project at a glance

Marketing website for **Lala Mahendra Aggarwal Hospital**: React 19 + TypeScript, Vite, Tailwind CSS v4,
Motion, React Router 7. Pages are pre-rendered to static HTML at build time and hydrated on the client.

| Command            | What it does                                                    |
| ------------------ | --------------------------------------------------------------- |
| `npm run dev`      | Dev server on http://localhost:5173                             |
| `npm run build`    | Type-check, build client + SSR bundle, pre-render routes        |
| `npm run check`    | Type-check + lint + format check — **must pass before handoff** |
| `npm run format`   | Format everything with Prettier                                 |
| `npm run lint:fix` | Auto-fix ESLint issues                                          |

## Folder structure

```
src/
├── constants/        # ALL constant values: content, URLs, routes, config numbers, reusable class sets
├── enums/            # ALL enums (string enums) — one file per domain
├── types/            # ALL shared types/interfaces — one file per domain/source file
├── config/           # Feature flags (features.ts)
├── components/
│   ├── ui/           # Generic, reusable building blocks (no business content)
│   ├── layout/       # Header, Footer, MobileDock, ScrollManager
│   ├── booking/      # Booking flow (hidden while features.showBooking is false)
│   └── cards/        # Card components
├── pages/            # One folder/file per route; pages/home/ is the homepage
├── templates/        # RESERVED, unused design options — do not edit, import or route (see its README)
├── lib/              # Pure helpers (no JSX content, no side effects at import)
├── data/             # Legacy content file (site.ts) — being migrated into constants/ + types/
└── index.css         # Tailwind theme tokens (colours, fonts) + base styles
```

## Rule 1 — No magic strings or magic numbers

A "magic" value is any literal whose meaning isn't obvious on its own, or that appears in more than one place.
**Every** such value lives in `src/constants/` (values) or `src/enums/` (fixed sets of options).

This includes: URLs, routes and hashes (`'/about'`, `'#faq'`), phone numbers, emails, user-visible copy
(headings, button labels, `aria-label`s, `alt` text), localStorage keys, event names, keyboard keys,
breakpoints, durations/delays, limits, IDs and slugs, status/variant names, and any number other than an
obvious `0`, `1` or `-1`.

```tsx
// ❌ Wrong
<Link to="/about">About us</Link>
setTimeout(next, 6000)
if (variant === 'primary') { … }

// ✅ Right
<Link to={AppRoute.About}>{NAV_LABELS.about}</Link>
setTimeout(next, HERO_SLIDE_INTERVAL_MS)
if (variant === ButtonVariant.Primary) { … }
```

**Allowed inline** (not magic):

- Tailwind `className` strings. If the **same** class set is used in more than one place, move it to a
  constant (see `outlineBtn` / `btnCoral` pattern in `src/pages/home/links.ts`) or a component.
- Import paths, `key` props built from data, test descriptions, and `console.warn/error` developer messages.
- CSS in `index.css`.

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
  belongs to. Types for `src/pages/home/Centres.tsx` → `src/types/centres.ts`; types for contact data →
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
  order. Never hand-format against it. Run `npm run format` before finishing.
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
- Pages must render identically on the server and client (they are pre-rendered): no `window`/`document`/
  `localStorage`/`Date.now()`/random values during render — use them inside effects.
- Style with Tailwind utilities and the theme tokens in `src/index.css` (`navy-*`, `coral-*`, font tokens).
  **No hex colours or arbitrary colour values in components** — add a token to `index.css` instead.
- Merge conditional classes with `cn()` from `@/lib/utils`.
- Use `<Link>` / `<NavLink>` for internal routes, `<a>` for `tel:`, `mailto:`, external and `#hash` links.
  External links get `target="_blank" rel="noreferrer"`.
- Icons come from `lucide-react`.

## Accessibility & performance

- Semantic HTML (`header`, `nav`, `main`, `section` with a heading, `footer`), one `h1` per page.
- Every interactive element is keyboard-reachable with a visible focus state; icon-only buttons have an
  `aria-label` (from constants).
- Every `<img>` has meaningful `alt` (or `alt=""` if decorative), explicit `width`/`height`, and
  `loading="lazy"` when below the fold. Use WebP from `public/img/` with `srcSet()` from `@/lib/utils`.
- Text contrast must meet WCAG AA.
- Respect `prefers-reduced-motion` (motion is wrapped in `MotionConfig reducedMotion="user"`).
- Keep the homepage bundle small: inner pages are lazy-loaded via `src/route-modules.ts`.

## Product rules (from the client)

- **Light, calm, trustworthy look** only — no dark themes, no saffron-orange as a main colour.
- **No scroll gimmicks**: no pinned/horizontal scroll, scroll-scrubbed text, marquees, glassmorphism.
  Simple scrolling with gentle fade-ins at most.
- **No online booking, no prices, no doctor listings** until the HMIS integration lands. Keep
  `features.showBooking` and `features.showDoctors` set to `false` unless told otherwise. Calls-to-action are
  Call / WhatsApp / Emergency / Directions.
- The homepage design is **Template 3 · Assurance** (navy + coral, Montserrat) in `src/pages/home/`.
  New pages and sections should match it.

## Brand / logo

- **Hospital name.** Full name: **Lala Mahendra Aggarwal Hospital** (`hospital.name`). Short name: **LMAH Hospital**
  (`hospital.shortName`). Never type either name in a component — always read it from `hospital`.
  - Use the **full name** where there is room and it matters: page `<title>`/meta, desktop header, footer,
    copyright line, About page intro.
  - Use the **short name** everywhere space is tight or the name repeats: mobile header, buttons, section labels,
    `aria-label`s, FAQs and body copy after the first mention.
- The official logo source is `public/logo.jpeg`. Web-ready derivatives live in `public/brand/`
  (`emblem.webp`, `favicon-48.png`, `apple-touch-icon.png`); paths are in `src/constants/brand.ts`.
- Always render the logo through `LogoMark` / `Logo` in `src/components/ui/Logo.tsx` — never draw placeholder
  or SVG logos. On dark backgrounds the emblem sits on a white tile.

## Adding a route

1. Add the path to the `AppRoute` enum.
2. Add a lazy module in `src/route-modules.ts` and register it in `preloadRoute`.
3. Add the `<Route>` in `src/App.tsx`.
4. Add the path to `ROUTES` in `scripts/prerender.mjs`.

## Existing code

Some older code (notably `src/data/site.ts` and `src/pages/home/`) predates these rules and still has inline
strings and types. **When you touch a file, bring the parts you change up to these rules.** Do not start a
repo-wide refactor unless asked.

## Before you hand off

1. `npm run format`
2. `npm run check` — type-check, lint and format check must all pass.
3. `npm run build` when you changed routes, pages, `index.css` or anything pre-rendered.
4. Don't commit or push unless asked. Never commit `.env*` files or secrets.

## Agent skills

- Skill folders are **local only** and gitignored: `.agents/`, `.claude/skills/` (and `.claude/settings.local.json`).
  Never commit them or remove them from `.gitignore`.
- The only skills file that is committed is `skills-lock.json` at the repo root — keep it up to date when you
  add or remove a skill.
