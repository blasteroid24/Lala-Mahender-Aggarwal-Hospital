import { IntroPart } from '@/enums/site-intro'
import type { IntroLayer } from '@/types/site-intro'

/**
 * The full logo (public/logo.svg) cut into see-through layers of the same size; stacked on white they are the logo.
 * Regenerate them whenever the logo changes.
 */
export const SITE_INTRO_LAYERS: readonly IntroLayer[] = [
  { part: IntroPart.Base, src: '/brand/intro/base.webp' },
  { part: IntroPart.Leaves, src: '/brand/intro/leaves.webp' },
  { part: IntroPart.Person, src: '/brand/intro/person.webp' },
  { part: IntroPart.Band, src: '/brand/intro/band.webp' },
  { part: IntroPart.Foundation, src: '/brand/intro/foundation.webp' },
]

/** Intrinsic size of every intro layer. */
export const SITE_INTRO_LAYER_SIZE = { width: 720, height: 700 } as const

/** sessionStorage flag: the intro already played in this browser tab. */
export const SITE_INTRO_SEEN_KEY = 'lmah:intro-seen'

/** `<html data-intro-seen>` hides the intro before the first paint (see `.site-intro` in globals.css). */
export const SITE_INTRO_SEEN_ATTRIBUTE = 'data-intro-seen'

/** Name of the intro's closing animation; when it ends the intro leaves the page. */
export const SITE_INTRO_EXIT_ANIMATION = 'site-intro-out'

/**
 * Runs inline before the page paints: a visitor who already saw the intro in this tab never sees it again, not even
 * for a frame. Blocked storage just means the intro plays.
 */
export const SITE_INTRO_SCRIPT = `try{if(sessionStorage.getItem('${SITE_INTRO_SEEN_KEY}'))document.documentElement.setAttribute('${SITE_INTRO_SEEN_ATTRIBUTE}','');else sessionStorage.setItem('${SITE_INTRO_SEEN_KEY}','1')}catch(e){}`
