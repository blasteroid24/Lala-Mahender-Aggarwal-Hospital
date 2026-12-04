'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import {
  HERO_SLIDE_INTERVAL_MS,
  HERO_SLIDER_LABELS,
  HERO_VARIANT_TONE,
  slideDotLabel,
  slidePositionLabel,
} from '@/constants/hero-slider'
import { SlideTone } from '@/enums/hero-slider'
import type { HeroSliderProps, SlideDotsProps } from '@/types/hero-slider'
import { HeroSlideView } from './HeroSlides'

/** Three plain dots, centred under the slide. White on dark slides, navy on light ones. */
function SlideDots({ slides, activeIndex, onSelect }: SlideDotsProps) {
  const isOnDark = HERO_VARIANT_TONE[slides[activeIndex].variant] === SlideTone.Dark
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center lg:bottom-28">
      <div
        role="group"
        aria-label={HERO_SLIDER_LABELS.dotsGroup}
        className="pointer-events-auto flex items-center gap-1"
      >
        {slides.map((slide, i) => {
          const isActive = i === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={slideDotLabel(i + 1, slide.label)}
              aria-current={isActive ? 'true' : undefined}
              className="group inline-flex size-6 items-center justify-center rounded-full"
            >
              <span
                className={cn(
                  'block size-2.5 rounded-full transition-[background-color,opacity] duration-300',
                  isOnDark ? 'bg-white shadow-[0_0_3px_rgb(0_0_0/0.45)]' : 'bg-navy-700',
                  isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-75',
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Auto-playing hero: every slide shows for HERO_SLIDE_INTERVAL_MS, with no pausing. */
export function HeroSlider({ slides, context }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = slides.length

  // Re-arms on every change, so picking a dot also restarts the 5s countdown
  useEffect(() => {
    if (total < 2) return
    const timer = window.setTimeout(() => setActiveIndex((i) => (i + 1) % total), HERO_SLIDE_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [activeIndex, total])

  return (
    <section
      aria-roledescription={HERO_SLIDER_LABELS.carouselRoleDescription}
      aria-label={HERO_SLIDER_LABELS.region}
      className="relative"
    >
      <div className="grid" aria-live="off">
        {slides.map((slide, i) => {
          const isActive = i === activeIndex
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription={HERO_SLIDER_LABELS.slideRoleDescription}
              aria-label={slidePositionLabel(i + 1, total, slide.label)}
              aria-hidden={!isActive}
              inert={!isActive}
              className={cn(
                'transition-[opacity,visibility] duration-700 ease-out [grid-area:1/1] motion-reduce:transition-none',
                isActive ? 'visible z-[1] opacity-100' : 'invisible opacity-0',
              )}
            >
              <HeroSlideView slide={slide} context={context} isFirst={i === 0} />
            </div>
          )
        })}
      </div>

      {total > 1 && <SlideDots slides={slides} activeIndex={activeIndex} onSelect={setActiveIndex} />}
    </section>
  )
}
