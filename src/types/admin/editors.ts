import type { ContentEntity, SettingKey } from '@/enums/content'
import type { AboutIntroPart, HomeHeadingPart } from '@/enums/editor'
import type { ListEntity, ListItem, MediaPreviewMap } from '@/types/admin/content'
import type { MediaLibraryItem } from '@/types/admin/media'
import type { ModuleAccess } from '@/types/admin/permissions'
import type { SettingValue } from '@/types/settings'

type EditorBase = { canEdit: boolean }
type ListEditorBase<E extends ListEntity> = EditorBase & { items: ListItem<E>[] }

export type FaqsEditorProps = ListEditorBase<ContentEntity.Faq>
export type TestimonialsEditorProps = ListEditorBase<ContentEntity.Testimonial>
export type QuickLinksEditorProps = ListEditorBase<ContentEntity.QuickLink>
export type StatsEditorProps = ListEditorBase<ContentEntity.Stat>
export type MilestonesEditorProps = ListEditorBase<ContentEntity.Milestone>
export type SpecialitiesEditorProps = ListEditorBase<ContentEntity.Speciality>
export type HeroSlidesEditorProps = ListEditorBase<ContentEntity.HeroSlide> & { previews: MediaPreviewMap }
export type FacilitiesEditorProps = ListEditorBase<ContentEntity.Facility> & { previews: MediaPreviewMap }

export type HomeHeadingCardProps = EditorBase & {
  headings: SettingValue<SettingKey.HomeHeadings>
  part: HomeHeadingPart
}
export type PageIntroCardProps = EditorBase & {
  settingKey: SettingKey.SpecialitiesHero | SettingKey.ContactHero
  value: SettingValue<SettingKey.ContactHero>
}
export type AboutIntroCardProps = EditorBase & {
  intro: SettingValue<SettingKey.AboutIntro>
  part: AboutIntroPart
  previews: MediaPreviewMap
}

export type HospitalDetailsScreenProps = {
  branding: SettingValue<SettingKey.Branding>
  seo: SettingValue<SettingKey.Seo>
  contact: SettingValue<SettingKey.Contact>
  hours: SettingValue<SettingKey.Hours>
  socials: SettingValue<SettingKey.Socials>
  previews: MediaPreviewMap
  brandingAccess: ModuleAccess
  contactAccess: ModuleAccess
}

export type MediaLibraryScreenProps = EditorBase & { items: MediaLibraryItem[] }

/** Fields of a page-intro setting (heading, highlighted words, intro) under an optional name prefix. */
export type PageHeroFieldsProps = { prefix?: string }
export type SectionHeadingFieldsProps = { prefix: string; hasEyebrow?: boolean }
export type IconCardEditorProps = EditorBase & {
  entity: ContentEntity.QualityPoint | ContentEntity.AboutValue
  title: string
  description: string
  items: ListItem<ContentEntity.QualityPoint | ContentEntity.AboutValue>[]
}
