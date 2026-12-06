import { z } from 'zod'
import { SITE_PATH_PATTERN, TEXT_LIMITS } from '@/constants/content'
import { CONTENT_MESSAGES } from '@/constants/validation'
import { formatIndianPhone, whatsappDigits } from '@/lib/phone'

/** A text field that must be filled in. */
export const requiredText = (max: number) =>
  z.string().trim().min(1, CONTENT_MESSAGES.required).max(max, CONTENT_MESSAGES.tooLong(max))

/** A text field that may be left blank (stored as ""). */
export const optionalText = (max: number) => z.string().trim().max(max, CONTENT_MESSAGES.tooLong(max))

/** A media-library image, or none. */
export const imageIdSchema = z.uuid().nullable()

/** A page on this site, e.g. "/about" or "/#facilities". */
export const sitePathSchema = z.string().trim().regex(SITE_PATH_PATTERN, CONTENT_MESSAGES.path)

/** Stored as "+91 98765 43210" whatever the editor typed. */
export const indianPhoneSchema = z
  .string()
  .trim()
  .refine((value) => formatIndianPhone(value) !== null, CONTENT_MESSAGES.phone)
  .transform((value) => formatIndianPhone(value) ?? value)

/** Stored as the digits wa.me needs ("919876543210"); accepts any way of writing the number. */
export const whatsappNumberSchema = z
  .string()
  .trim()
  .refine((value) => whatsappDigits(value) !== null, CONTENT_MESSAGES.phone)
  .transform((value) => whatsappDigits(value) ?? value)

/** Heading block of a homepage section: small label, title and one-line intro. */
export const sectionHeadingSchema = z.object({
  eyebrow: requiredText(TEXT_LIMITS.short),
  title: requiredText(TEXT_LIMITS.title),
  description: requiredText(TEXT_LIMITS.line),
})

/** Title with highlighted words, as used by page heroes and About headings. */
export const accentTitleSchema = z.object({
  title: requiredText(TEXT_LIMITS.title),
  /** Words of the title shown in the accent style; blank for none. */
  accent: optionalText(TEXT_LIMITS.short),
})

export const pageHeroSchema = accentTitleSchema.extend({ description: requiredText(TEXT_LIMITS.line) })
