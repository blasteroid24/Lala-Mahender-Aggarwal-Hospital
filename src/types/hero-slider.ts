import type { ComponentProps } from 'react'
import type { HeroSlide } from '@/types/content'
import type { ContactLinks } from '@/types/settings'

/** Settings-derived values the slides need (eyebrow defaults, phone links). */
export type HeroSlideContext = {
  links: ContactLinks
  emergencyPhone: string
  /** Default eyebrow for the banner slide, e.g. "Multi-speciality Hospital · Since 1994". */
  bannerEyebrow: string
  /** Default eyebrow for the emergency slide (emergency hours). */
  emergencyEyebrow: string
}

export type HeroSliderProps = { slides: HeroSlide[]; context: HeroSlideContext }

export type HeroSlideProps = { slide: HeroSlide; context: HeroSlideContext; isFirst: boolean }

export type SlideDotsProps = {
  slides: HeroSlide[]
  activeIndex: number
  onSelect: (index: number) => void
}

export type SlideHeadingProps = ComponentProps<'h2'> & { isFirst: boolean }
