/** How long each hero slide stays on screen before advancing. */
export const HERO_SLIDE_INTERVAL_MS = 5000

export const HERO_SLIDER_LABELS = {
  region: 'Hospital highlights',
  slideRoleDescription: 'slide',
  carouselRoleDescription: 'carousel',
  dotsGroup: 'Choose a slide',
} as const

/** Accessible name for a slide, e.g. "1 of 3: Care you can count on". */
export const slidePositionLabel = (position: number, total: number, title: string) =>
  `${position} of ${total}: ${title}`

/** Accessible name for a slide dot, e.g. "Show slide 2: Advanced technology". */
export const slideDotLabel = (position: number, title: string) => `Show slide ${position}: ${title}`
