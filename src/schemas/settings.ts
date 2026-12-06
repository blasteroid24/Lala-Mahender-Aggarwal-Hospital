import { z } from 'zod'
import { ESTABLISHED_YEAR_RANGE, TEXT_LIMITS } from '@/constants/content'
import { CONTENT_MESSAGES } from '@/constants/validation'
import { SettingKey } from '@/enums/content'
import {
  accentTitleSchema,
  imageIdSchema,
  indianPhoneSchema,
  optionalText,
  pageHeroSchema,
  requiredText,
  sectionHeadingSchema,
  whatsappNumberSchema,
} from './fields'

/** Blank hides the icon; "#" is a placeholder until the client shares the real profile. */
const socialUrlSchema = z.union([z.httpUrl(CONTENT_MESSAGES.socialUrl), z.literal(''), z.literal('#')], {
  error: CONTENT_MESSAGES.socialUrl,
})

/** Storage keys of the favicon and Apple touch icon generated from the logo (null = the built-in files). */
const brandIconsSchema = z.object({ favicon: z.string().min(1), apple: z.string().min(1) }).nullable()

export const brandingSettingsSchema = z.object({
  name: requiredText(TEXT_LIMITS.short),
  shortName: requiredText(TEXT_LIMITS.short),
  tagline: requiredText(TEXT_LIMITS.short),
  established: z
    .int(CONTENT_MESSAGES.year)
    .min(ESTABLISHED_YEAR_RANGE.min, CONTENT_MESSAGES.year)
    .max(ESTABLISHED_YEAR_RANGE.max, CONTENT_MESSAGES.year),
  /** Square logo emblem; null shows the built-in emblem. */
  logoImageId: imageIdSchema,
  icons: brandIconsSchema,
})

export const contactSettingsSchema = z.object({
  phone: indianPhoneSchema,
  emergencyPhone: indianPhoneSchema,
  /** Digits only, with country code — used to build the wa.me link. */
  whatsapp: whatsappNumberSchema,
  email: z.email(CONTENT_MESSAGES.email),
  address: requiredText(TEXT_LIMITS.line),
  // http(s) only: z.url() would also accept javascript: links
  mapsUrl: z.httpUrl(CONTENT_MESSAGES.url),
})

export const hoursSettingsSchema = z.object({
  opd: requiredText(TEXT_LIMITS.short),
  emergency: requiredText(TEXT_LIMITS.short),
})

export const socialsSettingsSchema = z.object({
  facebook: socialUrlSchema,
  instagram: socialUrlSchema,
  linkedin: socialUrlSchema,
  youtube: socialUrlSchema,
})

export const seoSettingsSchema = z.object({
  defaultTitle: requiredText(TEXT_LIMITS.title),
  defaultDescription: requiredText(TEXT_LIMITS.line),
  ogImageId: imageIdSchema,
})

export const aboutIntroSettingsSchema = z.object({
  hero: pageHeroSchema,
  missionTitle: requiredText(TEXT_LIMITS.title),
  /** Trailing words of the title shown in the accent style. */
  missionAccent: optionalText(TEXT_LIMITS.short),
  missionBody: requiredText(TEXT_LIMITS.paragraph),
  primaryImageId: imageIdSchema,
  secondaryImageId: imageIdSchema,
  values: accentTitleSchema.extend({ eyebrow: requiredText(TEXT_LIMITS.short) }),
  journey: accentTitleSchema.extend({ eyebrow: requiredText(TEXT_LIMITS.short) }),
})

export const homeHeadingsSettingsSchema = z.object({
  centres: sectionHeadingSchema,
  facilities: sectionHeadingSchema,
  quality: sectionHeadingSchema.omit({ eyebrow: true }),
  stories: sectionHeadingSchema,
  faq: sectionHeadingSchema,
})

/** Validates the JSONB `value` of each settings row, on write (admin) and on read (loaders). */
export const settingSchemas = {
  [SettingKey.Branding]: brandingSettingsSchema,
  [SettingKey.Contact]: contactSettingsSchema,
  [SettingKey.Hours]: hoursSettingsSchema,
  [SettingKey.Socials]: socialsSettingsSchema,
  [SettingKey.Seo]: seoSettingsSchema,
  [SettingKey.AboutIntro]: aboutIntroSettingsSchema,
  [SettingKey.HomeHeadings]: homeHeadingsSettingsSchema,
  [SettingKey.SpecialitiesHero]: pageHeroSchema,
  [SettingKey.ContactHero]: pageHeroSchema,
} as const
