import type { z } from 'zod'
import type { ContentEntity, SettingKey } from '@/enums/content'
import type {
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
import type { settingSchemas } from '@/schemas/settings'

/** Content kept as an ordered, show/hide-able list (everything with history except settings). */
export type ListEntity = Exclude<ContentEntity, ContentEntity.Setting>

/** The fields an editor fills in for one item of each list. */
export type ListValues = {
  [ContentEntity.HeroSlide]: z.infer<typeof heroSlideInputSchema>
  [ContentEntity.QuickLink]: z.infer<typeof quickLinkInputSchema>
  [ContentEntity.Stat]: z.infer<typeof statInputSchema>
  [ContentEntity.Facility]: z.infer<typeof facilityInputSchema>
  [ContentEntity.QualityPoint]: z.infer<typeof iconCardInputSchema>
  [ContentEntity.Speciality]: z.infer<typeof specialityInputSchema>
  [ContentEntity.Testimonial]: z.infer<typeof testimonialInputSchema>
  [ContentEntity.Faq]: z.infer<typeof faqInputSchema>
  [ContentEntity.AboutValue]: z.infer<typeof iconCardInputSchema>
  [ContentEntity.Milestone]: z.infer<typeof milestoneInputSchema>
}

/** One row of a list as the admin edits it. */
export type ListItem<E extends ListEntity> = { id: string; isActive: boolean; values: ListValues[E] }

/** What `content_versions.snapshot` holds for a list item. */
export type ListSnapshot<E extends ListEntity> = { isActive: boolean; values: ListValues[E] }

/** Form values of a setting (what the editor types, before phone numbers are normalised). */
export type SettingInput<K extends SettingKey> = z.input<(typeof settingSchemas)[K]>

/** A media-library image as the admin shows it: a small preview plus what's needed to describe it. */
export type MediaPreview = {
  id: string
  /** A small variant, for thumbnails. */
  src: string
  alt: string
  width: number
  height: number
  name: string
}

/** Images a screen's items point at, by id — so forms can show the current picture. */
export type MediaPreviewMap = Record<string, MediaPreview>

/** One saved version in the history drawer. */
export type VersionEntry = {
  id: string
  /** ISO date-time */
  at: string
  byName: string | null
  snapshot: unknown
}

/** Arguments of the generic list actions. */
export type SaveListItemInput = { entity: ListEntity; id: string | null; values: unknown }
export type ListItemRef = { entity: ListEntity; id: string }
export type ToggleListItemInput = ListItemRef & { isActive: boolean }
export type ReorderListInput = { entity: ListEntity; ids: string[] }
export type SaveSettingInput = { key: SettingKey; value: unknown }
export type VersionsQuery = { entity: ContentEntity; entityId: string }
