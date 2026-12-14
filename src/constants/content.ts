import { SpecialityGroup } from '@/enums/content'

/** Hero slides show at most two buttons. */
export const HERO_MAX_CTAS = 2

/** Hero image focal point: percent from the left / top; 50 keeps the centre in view. */
export const HERO_FOCUS_CENTER_PERCENT = 50
export const HERO_FOCUS_MAX_PERCENT = 100

/** Tab labels of the homepage Centres section, in display order. */
export const SPECIALITY_GROUP_LABELS: Record<SpecialityGroup, string> = {
  [SpecialityGroup.HeartBrain]: 'Heart & Brain',
  [SpecialityGroup.SurgeryCancer]: 'Surgery & Cancer',
  [SpecialityGroup.WomenChildren]: 'Women & Children',
  [SpecialityGroup.Diagnostics]: 'Diagnostics & Support',
}

/** Footer lists this many specialities before "All specialities". */
export const FOOTER_SPECIALITY_COUNT = 6

/** Ends the footer's copyright line, after "© {year} {hospital name}." */
export const FOOTER_RIGHTS_RESERVED = 'All rights reserved.'

/** Homepage shows this many testimonials. */
export const HOME_TESTIMONIAL_COUNT = 6

/** Longest text each kind of content field accepts — generous, but short enough to keep the design intact. */
export const TEXT_LIMITS = {
  /** Labels, names, tags, button text. */
  short: 80,
  /** Headings and titles. */
  title: 140,
  /** One- or two-sentence intros and summaries. */
  line: 320,
  /** Card bodies, answers, quotes. */
  paragraph: 900,
} as const

/** Earliest and latest year accepted for "established". */
export const ESTABLISHED_YEAR_RANGE = { min: 1800, max: 2100 } as const

/** Stat values are whole numbers shown with a counter. */
export const STAT_VALUE_MAX = 1_000_000
/** A stat suffix is a symbol or short unit: "+", "%", "k+". */
export const STAT_SUFFIX_MAX_LENGTH = 4

/** Speciality slugs: lower-case words joined by hyphens (used in /specialities#slug). */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const SPECIALITY_HIGHLIGHTS_MAX = 8

/** Links allowed inside rich text: web, email, phone, or a path on this site. */
export const RICH_TEXT_LINK_PATTERN = /^(https?:\/\/|mailto:|tel:|\/(?![/\\])|#)/

/** An http(s) link — opened in a new tab. */
export const WEB_LINK_PATTERN = /^https?:\/\//

/** A path on this site: starts with one "/" ("//host" and "/\host" would take visitors to another site). */
export const SITE_PATH_PATTERN = /^\/(?![/\\])/
