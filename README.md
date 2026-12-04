# Hospital Website Template — Lala Mahendra Aggarwal Hospital

A fast, modern, fully responsive hospital website built with React 19, Vite, Tailwind CSS v4 and Motion.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Re-using this template for another hospital

1. **Content** — edit `src/data/site.ts`. Hospital name, phones, address, specialities, doctors, stats,
   case stories, testimonials, health packages, FAQs and milestones all live there.
2. **Brand colours** — edit the `--color-brand-*` / `--color-mint-*` tokens at the top of `src/index.css`.
3. **Images** — replace the WebP files in `public/img/` (keep the same names, or update paths in `site.ts`).
4. **Booking** — `src/components/booking/BookingForm.tsx` → `handleSubmit` is front-end only.
   Connect it to your backend, EmailJS, WhatsApp API or CRM before launch.

> All names, figures, prices, ratings and testimonials in `site.ts` are placeholders — replace them with
> verified information from the client before going live.

## Feature switches

`src/config/features.ts` holds site-wide switches:

| Flag          | Default | Effect                                                                                                                                                  |
| ------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `showDoctors` | `false` | Doctors section, "Find a Doctor" link and `/doctors` page (will be fed by the HMIS integration). Also remove/add `/doctors` in `scripts/prerender.mjs`. |
| `showBooking` | `false` | Booking forms/buttons and health-package prices. When off, CTAs become Call / WhatsApp.                                                                 |

## Homepage design

The homepage (`/`) uses the finalised **Template 3 · Assurance** design: banner slider hero, "How can we help"
search, tabbed specialities; navy & coral-red, Montserrat. Its code is in `src/pages/home/` and it has its own
header and footer. The inner pages (`/about`, `/specialities`, `/contact`) still use the shared site layout.

The other design options (Templates 1, 2 and 4) are kept, unused, in `src/templates/`. See
`src/templates/README.md` for how to preview or restore one.

## Pages

| Route           | Page                                                                                                        |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`             | Home (Assurance) — banner slider, "How can we help", centres, stats, facilities, quality, testimonials, FAQ |
| `/specialities` | All centres of excellence with deep links (`#cardiology`)                                                   |
| `/doctors`      | Doctor directory with search + speciality filter (`?q=` / `?speciality=`)                                   |
| `/about`        | Mission, values, timeline                                                                                   |
| `/contact`      | Contact channels, booking form, map                                                                         |

## Project structure

```
src/
├── data/site.ts             # ← all content lives here
├── components/
│   ├── booking/             # Booking modal, provider (useBooking) and form
│   ├── cards/               # DoctorCard
│   ├── layout/              # Header, Footer, MobileDock, ScrollManager
│   └── ui/                  # Reveal, Counter, Accordion, SectionHeading, PageHero, Logo
├── pages/                   # Route components (inner pages are lazy-loaded)
│   └── home/                # Homepage — Assurance design, own header/footer
├── templates/               # Reserved, unused design options (Templates 1, 2, 4)
└── index.css                # Design tokens + component classes
```

## Performance & accessibility notes

- Images are pre-compressed WebP (~1.4 MB total vs ~20 MB of original PNG/JPEG); below-the-fold images lazy-load.
- Icons are tree-shaken SVGs (lucide-react) — no icon font download.
- Inner pages are code-split; the hero image is preloaded.
- Animations respect `prefers-reduced-motion`.
- Mobile gets a thumb-reachable action dock (Emergency · Book · WhatsApp · Call).
