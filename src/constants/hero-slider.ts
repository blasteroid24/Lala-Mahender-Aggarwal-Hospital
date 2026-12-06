import { HeroSlideVariant } from '@/enums/content'
import { SlideTone } from '@/enums/hero-slider'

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

/** Background brightness of each slide layout — decides the colour of the slide dots. */
export const HERO_VARIANT_TONE: Record<HeroSlideVariant, SlideTone> = {
  [HeroSlideVariant.Banner]: SlideTone.Dark,
  [HeroSlideVariant.Feature]: SlideTone.Light,
  [HeroSlideVariant.Emergency]: SlideTone.Light,
}

/** Joins the banner eyebrow, e.g. "Multi-speciality Hospital · Since 1994". */
export const bannerEyebrow = (tagline: string, established: number) => `${tagline} · Since ${established}`

export const HERO_EMERGENCY_BUTTON_LABEL = 'Emergency helpline'
