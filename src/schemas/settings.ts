import { z } from 'zod'
import { SettingKey } from '@/enums/content'

/** Blank hides the icon; "#" is a placeholder until the client shares the real profile. */
const socialUrlSchema = z.union([z.url(), z.literal(''), z.literal('#')])

export const brandingSettingsSchema = z.object({
  name: z.string().trim().min(1),
  shortName: z.string().trim().min(1),
  tagline: z.string().trim().min(1),
  established: z.int().min(1800).max(2100),
})

export const contactSettingsSchema = z.object({
  phone: z.string().trim().min(1),
  emergencyPhone: z.string().trim().min(1),
  /** Digits only, with country code — used to build the wa.me link. */
  whatsapp: z.string().regex(/^\d{8,15}$/),
  email: z.email(),
  address: z.string().trim().min(1),
  mapsUrl: z.url(),
})

export const hoursSettingsSchema = z.object({
  opd: z.string().trim().min(1),
  emergency: z.string().trim().min(1),
})

export const socialsSettingsSchema = z.object({
  facebook: socialUrlSchema,
  instagram: socialUrlSchema,
  linkedin: socialUrlSchema,
  youtube: socialUrlSchema,
})

export const seoSettingsSchema = z.object({
  defaultTitle: z.string().trim().min(1),
  defaultDescription: z.string().trim().min(1),
  ogImageId: z.uuid().nullable(),
})

export const aboutIntroSettingsSchema = z.object({
  missionTitle: z.string().trim().min(1),
  /** Trailing words of the title shown in the accent style. */
  missionAccent: z.string().trim(),
  missionBody: z.string().trim().min(1),
  primaryImageId: z.uuid().nullable(),
  secondaryImageId: z.uuid().nullable(),
})

/** Validates the JSONB `value` of each settings row, on write (admin) and on read (loaders). */
export const settingSchemas = {
  [SettingKey.Branding]: brandingSettingsSchema,
  [SettingKey.Contact]: contactSettingsSchema,
  [SettingKey.Hours]: hoursSettingsSchema,
  [SettingKey.Socials]: socialsSettingsSchema,
  [SettingKey.Seo]: seoSettingsSchema,
  [SettingKey.AboutIntro]: aboutIntroSettingsSchema,
} as const
