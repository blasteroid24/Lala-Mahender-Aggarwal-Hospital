import type { z } from 'zod'
import type { SettingKey } from '@/enums/content'
import type { settingSchemas } from '@/schemas/settings'

export type SettingValue<K extends SettingKey> = z.infer<(typeof settingSchemas)[K]>

export type BrandingSettings = SettingValue<SettingKey.Branding>
export type ContactSettings = SettingValue<SettingKey.Contact>
export type HoursSettings = SettingValue<SettingKey.Hours>
export type SocialsSettings = SettingValue<SettingKey.Socials>
export type SeoSettings = SettingValue<SettingKey.Seo>
export type AboutIntroSettings = SettingValue<SettingKey.AboutIntro>

/** Everything the site header, footer and contact blocks need — loaded once per page. */
export type SiteSettings = {
  branding: BrandingSettings
  contact: ContactSettings
  hours: HoursSettings
  socials: SocialsSettings
}

/** Ready-made hrefs derived from contact settings. */
export type ContactLinks = {
  call: string
  emergency: string
  whatsapp: string
  directions: string
  mail: string
}
