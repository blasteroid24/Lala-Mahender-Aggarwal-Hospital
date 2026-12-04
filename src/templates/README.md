# Reserved landing-page templates

Design options that were presented to the client but are **not in use**. Template 3 ("Assurance")
was chosen and now lives at `src/pages/home/` as the `/` homepage.

| Folder        | Template                | Look                                                                                          |
| ------------- | ----------------------- | --------------------------------------------------------------------------------------------- |
| `template-1/` | 1 · Classic Care        | Teal & mint; hero search, specialities, technology, stories, FAQ                              |
| `template-2/` | 2 · Visionary           | Full-screen photo hero + quick-actions bar; white & sage with forest green, Fraunces headings |
| `template-4/` | 4 · Every Stage of Life | Split colour/photo hero, care by life stage; calm teal-green & soft peach, DM Sans            |

Nothing imports these folders, so they are not bundled. They still sit under `src/`, so
`tsc` and ESLint keep checking them and they stay buildable. Tailwind skips them
(`@source not` in `src/index.css`), so they add no CSS. Their colour tokens and fonts are still in `src/index.css`.

## Previewing or restoring one

1. Remove the `@source not "./templates"` line from `src/index.css`.
2. Add a route in `src/App.tsx`, e.g. `<Route path="/template-2" element={<Template2 />} />`, with
   `export const Template2 = lazyRoute(() => import('@/templates/template-2'))` in `src/route-modules.ts`.
   Template 1 is a page body only, so render it inside `MainLayout` (it uses the shared site header and footer).
3. Add the path to `ROUTES` in `scripts/prerender.mjs` so it gets pre-rendered.
