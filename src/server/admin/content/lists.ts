import 'server-only'
import { homeSectionHref, specialityHref } from '@/constants/site'
import { HERO_MIN_ACTIVE_SLIDES } from '@/constants/admin/content'
import {
  aboutValues,
  facilities,
  faqs,
  heroSlides,
  milestones,
  qualityPoints,
  quickLinks,
  specialities,
  stats,
  testimonials,
} from '@/db/schema'
import { AdminModule } from '@/enums/admin'
import { CacheTag } from '@/enums/cache'
import { ContentEntity } from '@/enums/content'
import { AppRoute, HomeSection } from '@/enums/routes'
import {
  facilityInputSchema,
  faqInputSchema,
  heroSlideInputSchema,
  iconCardInputSchema,
  milestoneInputSchema,
  quickLinkInputSchema,
  specialityInputSchema,
  statInputSchema,
  testimonialInputSchema,
} from '@/schemas/content'
import type { ListEntity, ListValues } from '@/types/admin/content'
import type { z } from 'zod'

/** Table behind each list. */
export const LIST_TABLES = {
  [ContentEntity.HeroSlide]: heroSlides,
  [ContentEntity.QuickLink]: quickLinks,
  [ContentEntity.Stat]: stats,
  [ContentEntity.Facility]: facilities,
  [ContentEntity.QualityPoint]: qualityPoints,
  [ContentEntity.Speciality]: specialities,
  [ContentEntity.Testimonial]: testimonials,
  [ContentEntity.Faq]: faqs,
  [ContentEntity.AboutValue]: aboutValues,
  [ContentEntity.Milestone]: milestones,
} as const

type ListTables = typeof LIST_TABLES
type Row<E extends ListEntity> = ListTables[E]['$inferSelect']
type RowValues<E extends ListEntity> = Partial<ListTables[E]['$inferInsert']>

type ListConfig<E extends ListEntity> = {
  /** Who may change it. */
  module: AdminModule
  /** Public caches to refresh after a change. */
  tags: CacheTag[]
  schema: z.ZodType<ListValues[E]>
  /** Where it shows on the public site ("View on site" after a save). */
  viewHref: (values: ListValues[E]) => string
  /** Name used in the activity log and the list. */
  describe: (values: ListValues[E]) => string
  /** Row columns written from the form (blank optional text becomes null where the column is nullable). */
  toRow: (values: ListValues[E]) => RowValues<E>
  /** Form values read from a row. */
  toValues: (row: Row<E>) => ListValues[E]
  /** Hiding or deleting may not leave fewer visible items than this. */
  minActive?: number
}

const blankToNull = (value: string) => value || null

const same = <T>(values: T) => values

const home = (section: HomeSection) => () => homeSectionHref(section)

export const LIST_CONFIG: { [E in ListEntity]: ListConfig<E> } = {
  [ContentEntity.HeroSlide]: {
    module: AdminModule.HeroSlider,
    tags: [CacheTag.HeroSlides],
    schema: heroSlideInputSchema,
    viewHref: () => AppRoute.Home,
    describe: (values) => values.label,
    toRow: (values) => ({
      ...values,
      eyebrow: blankToNull(values.eyebrow),
      titleAccent: blankToNull(values.titleAccent),
    }),
    toValues: (row) => ({
      variant: row.variant,
      label: row.label,
      eyebrow: row.eyebrow ?? '',
      title: row.title,
      titleAccent: row.titleAccent ?? '',
      body: row.body,
      imageId: row.imageId,
      imageFocusX: row.imageFocusX,
      imageFocusY: row.imageFocusY,
      ctas: row.ctas,
    }),
    minActive: HERO_MIN_ACTIVE_SLIDES,
  },
  [ContentEntity.QuickLink]: {
    module: AdminModule.HomeSections,
    tags: [CacheTag.QuickLinks],
    schema: quickLinkInputSchema,
    viewHref: () => AppRoute.Home,
    describe: (values) => values.label,
    toRow: (values) => ({ ...values, description: blankToNull(values.description), href: blankToNull(values.href) }),
    toValues: (row) => ({
      label: row.label,
      description: row.description ?? '',
      action: row.action,
      href: row.href ?? '',
    }),
  },
  [ContentEntity.Stat]: {
    module: AdminModule.HomeSections,
    tags: [CacheTag.Stats],
    schema: statInputSchema,
    viewHref: () => AppRoute.Home,
    describe: (values) => `${values.value}${values.suffix} ${values.label}`,
    toRow: same,
    toValues: (row) => ({ value: row.value, suffix: row.suffix, label: row.label }),
  },
  [ContentEntity.Facility]: {
    module: AdminModule.HomeSections,
    tags: [CacheTag.Facilities],
    schema: facilityInputSchema,
    viewHref: home(HomeSection.Facilities),
    describe: (values) => values.title,
    toRow: same,
    toValues: (row) => ({ tag: row.tag, title: row.title, description: row.description, imageId: row.imageId }),
  },
  [ContentEntity.QualityPoint]: {
    module: AdminModule.HomeSections,
    tags: [CacheTag.QualityPoints],
    schema: iconCardInputSchema,
    viewHref: () => AppRoute.Home,
    describe: (values) => values.title,
    toRow: same,
    toValues: (row) => ({ icon: row.icon, title: row.title, description: row.description }),
  },
  [ContentEntity.Speciality]: {
    module: AdminModule.Specialities,
    tags: [CacheTag.Specialities],
    schema: specialityInputSchema,
    viewHref: (values) => specialityHref(values.slug),
    describe: (values) => values.name,
    toRow: same,
    toValues: (row) => ({
      name: row.name,
      slug: row.slug,
      icon: row.icon,
      group: row.group,
      summary: row.summary,
      description: row.description,
      highlights: row.highlights,
    }),
  },
  [ContentEntity.Testimonial]: {
    module: AdminModule.Testimonials,
    tags: [CacheTag.Testimonials],
    schema: testimonialInputSchema,
    viewHref: home(HomeSection.Stories),
    describe: (values) => values.name,
    toRow: same,
    toValues: (row) => ({ quote: row.quote, name: row.name, role: row.role }),
  },
  [ContentEntity.Faq]: {
    module: AdminModule.Faqs,
    tags: [CacheTag.Faqs],
    schema: faqInputSchema,
    viewHref: home(HomeSection.Faq),
    describe: (values) => values.question,
    toRow: same,
    toValues: (row) => ({ question: row.question, answer: row.answer }),
  },
  [ContentEntity.AboutValue]: {
    module: AdminModule.AboutPage,
    tags: [CacheTag.AboutValues],
    schema: iconCardInputSchema,
    viewHref: () => AppRoute.About,
    describe: (values) => values.title,
    toRow: same,
    toValues: (row) => ({ icon: row.icon, title: row.title, description: row.description }),
  },
  [ContentEntity.Milestone]: {
    module: AdminModule.AboutPage,
    tags: [CacheTag.Milestones],
    schema: milestoneInputSchema,
    viewHref: () => AppRoute.About,
    describe: (values) => `${values.year} — ${values.text}`,
    toRow: same,
    toValues: (row) => ({ year: row.year, text: row.text }),
  },
}
