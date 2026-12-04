import type { ReactNode } from 'react'
import type { SlideTone } from '@/enums/hero-slider'

export type HeroSlide = {
  /** Short title, used for screen-reader labels. */
  label: string
  /** Background brightness, so the dots stay visible on top of it. */
  tone: SlideTone
  render: () => ReactNode
}

export type SlideDotsProps = {
  slides: HeroSlide[]
  activeIndex: number
  onSelect: (index: number) => void
}
