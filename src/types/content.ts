import type { AboutIntroSettings } from '@/types/settings'
import type { z } from 'zod'
import type { InferSelectModel } from 'drizzle-orm'
import type { heroCtaSchema } from '@/schemas/content'
import type * as schema from '@/db/schema'
import type { ImageAsset } from '@/types/media'

export type HeroCta = z.infer<typeof heroCtaSchema>

/** Row types inferred from the Drizzle schema. */
export type HeroSlideRow = InferSelectModel<typeof schema.heroSlides>
export type SpecialityRow = InferSelectModel<typeof schema.specialities>
export type FacilityRow = InferSelectModel<typeof schema.facilities>
export type StatRow = InferSelectModel<typeof schema.stats>
export type TestimonialRow = InferSelectModel<typeof schema.testimonials>
export type FaqRow = InferSelectModel<typeof schema.faqs>
export type QuickLinkRow = InferSelectModel<typeof schema.quickLinks>
export type AboutValueRow = InferSelectModel<typeof schema.aboutValues>
export type MilestoneRow = InferSelectModel<typeof schema.milestones>
export type QualityPointRow = InferSelectModel<typeof schema.qualityPoints>
export type MediaRow = InferSelectModel<typeof schema.media>

/** What public components receive: plain data, images already resolved to URLs. */
export type HeroSlide = Pick<
  HeroSlideRow,
  'id' | 'variant' | 'label' | 'eyebrow' | 'title' | 'titleAccent' | 'body' | 'ctas' | 'imageFocusX' | 'imageFocusY'
> & {
  image: ImageAsset | null
}
export type Speciality = Pick<
  SpecialityRow,
  'id' | 'slug' | 'name' | 'icon' | 'group' | 'summary' | 'description' | 'highlights'
> & {
  /** Plain-text version of the description, for cards and search. */
  descriptionText: string
}
export type Facility = Pick<FacilityRow, 'id' | 'title' | 'description' | 'tag'> & { image: ImageAsset | null }
export type Stat = Pick<StatRow, 'id' | 'value' | 'suffix' | 'label'>
export type Testimonial = Pick<TestimonialRow, 'id' | 'name' | 'role' | 'quote'>
export type Faq = Pick<FaqRow, 'id' | 'question' | 'answer'>
export type QuickLink = Pick<QuickLinkRow, 'id' | 'label' | 'description' | 'action' | 'href'>
export type AboutValue = Pick<AboutValueRow, 'id' | 'title' | 'description' | 'icon'>
export type Milestone = Pick<MilestoneRow, 'id' | 'year' | 'text'>
export type QualityPoint = Pick<QualityPointRow, 'id' | 'title' | 'description' | 'icon'>

/** The About page's editable text, with its two image ids resolved to images. */
export type AboutIntro = Omit<AboutIntroSettings, 'primaryImageId' | 'secondaryImageId'> & {
  primaryImage: ImageAsset | null
  secondaryImage: ImageAsset | null
}
