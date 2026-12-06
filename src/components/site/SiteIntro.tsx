'use client'

import { useState, type AnimationEvent } from 'react'
import { SITE_INTRO_EXIT_ANIMATION, SITE_INTRO_LAYER_SIZE, SITE_INTRO_LAYERS } from '@/constants/site-intro'

/**
 * First visit of the tab: the full logo builds itself over the page for about three seconds (ring, leaves, person,
 * then the name band and the foundation line), then fades into the site. Pure CSS (`.site-intro` in globals.css), so
 * it also ends without JavaScript; a tap skips it. Hidden for repeat visits by an inline script in the site layout,
 * and for visitors who ask for reduced motion.
 */
export function SiteIntro() {
  const [isSkipped, setIsSkipped] = useState(false)
  const [isDone, setIsDone] = useState(false)

  function onAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && event.animationName === SITE_INTRO_EXIT_ANIMATION) setIsDone(true)
  }

  if (isDone) return null
  return (
    <div
      aria-hidden="true"
      data-skipped={isSkipped || undefined}
      className="site-intro"
      onClick={() => setIsSkipped(true)}
      onAnimationEnd={onAnimationEnd}
    >
      <div className="site-intro-logo">
        {SITE_INTRO_LAYERS.map((layer) => (
          <img
            key={layer.part}
            src={layer.src}
            width={SITE_INTRO_LAYER_SIZE.width}
            height={SITE_INTRO_LAYER_SIZE.height}
            alt=""
            decoding="async"
            data-part={layer.part}
            className="site-intro-layer"
          />
        ))}
      </div>
    </div>
  )
}
