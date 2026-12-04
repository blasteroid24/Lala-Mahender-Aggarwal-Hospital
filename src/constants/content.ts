import { SpecialityGroup } from '@/enums/content'

/** Hero slides show at most two buttons. */
export const HERO_MAX_CTAS = 2

/** Tab labels of the homepage Centres section, in display order. */
export const SPECIALITY_GROUP_LABELS: Record<SpecialityGroup, string> = {
  [SpecialityGroup.HeartBrain]: 'Heart & Brain',
  [SpecialityGroup.SurgeryCancer]: 'Surgery & Cancer',
  [SpecialityGroup.WomenChildren]: 'Women & Children',
  [SpecialityGroup.Diagnostics]: 'Diagnostics & Support',
}

/** Footer lists this many specialities before "All specialities". */
export const FOOTER_SPECIALITY_COUNT = 6

/** Homepage shows this many testimonials. */
export const HOME_TESTIMONIAL_COUNT = 6
