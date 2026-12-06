import type { SettingKey } from '@/enums/content'
import type {
  AboutValue,
  Facility,
  Faq,
  HeroSlide,
  Milestone,
  QualityPoint,
  QuickLink,
  Speciality,
  Stat,
  Testimonial,
} from '@/types/content'
import type { ImageAsset } from '@/types/media'
import type { SettingValue } from '@/types/settings'

/**
 * Where public pages read their content from: the live, cached tables (the website) or the live tables with drafts
 * applied (the visual editor's preview). Both return exactly the same shapes, so pages render the same either way.
 */
export type ContentSource = {
  setting: <K extends SettingKey>(key: K) => Promise<SettingValue<K>>
  /** Images by id; deleted or unknown ids are left out. */
  images: (ids: (string | null)[]) => Promise<Record<string, ImageAsset>>
  heroSlides: () => Promise<HeroSlide[]>
  quickLinks: () => Promise<QuickLink[]>
  stats: () => Promise<Stat[]>
  facilities: () => Promise<Facility[]>
  qualityPoints: () => Promise<QualityPoint[]>
  testimonials: () => Promise<Testimonial[]>
  faqs: () => Promise<Faq[]>
  specialities: () => Promise<Speciality[]>
  aboutValues: () => Promise<AboutValue[]>
  milestones: () => Promise<Milestone[]>
}
