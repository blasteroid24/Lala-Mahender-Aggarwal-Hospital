import { z } from 'zod'
import {
  HERO_FOCUS_MAX_PERCENT,
  HERO_MAX_CTAS,
  SLUG_PATTERN,
  SPECIALITY_HIGHLIGHTS_MAX,
  STAT_SUFFIX_MAX_LENGTH,
  STAT_VALUE_MAX,
  TEXT_LIMITS,
} from '@/constants/content'
import { CONTENT_MESSAGES } from '@/constants/validation'
import { ContentIcon, HeroSlideVariant, LinkAction, SpecialityGroup } from '@/enums/content'
import { imageIdSchema, optionalText, requiredText, sitePathSchema } from './fields'
import { richTextDocSchema } from './rich-text'

const needsPath = (item: { action: LinkAction; href?: string | null }) =>
  item.action !== LinkAction.InternalLink || Boolean(item.href)

const pathIssue = { message: CONTENT_MESSAGES.path, path: ['href'] }

/** A hero-slide button. `href` is only used (and required) for internal links. */
export const heroCtaSchema = z
  .object({
    label: requiredText(TEXT_LIMITS.short),
    action: z.enum(LinkAction),
    href: sitePathSchema.optional(),
  })
  .refine(needsPath, pathIssue)

export const heroCtasSchema = z.array(heroCtaSchema).max(HERO_MAX_CTAS, CONTENT_MESSAGES.tooMany(HERO_MAX_CTAS))

const focusPercent = z.int().min(0).max(HERO_FOCUS_MAX_PERCENT)

// ——— Editable list items: the fields an editor fills in (id, position and show/hide are handled by the list) ———

export const heroSlideInputSchema = z.object({
  variant: z.enum(HeroSlideVariant),
  label: requiredText(TEXT_LIMITS.short),
  eyebrow: optionalText(TEXT_LIMITS.short),
  title: requiredText(TEXT_LIMITS.title),
  titleAccent: optionalText(TEXT_LIMITS.short),
  body: requiredText(TEXT_LIMITS.line),
  imageId: imageIdSchema,
  imageFocusX: focusPercent,
  imageFocusY: focusPercent,
  ctas: heroCtasSchema,
})

export const quickLinkInputSchema = z
  .object({
    label: requiredText(TEXT_LIMITS.short),
    description: optionalText(TEXT_LIMITS.short),
    action: z.enum(LinkAction),
    href: z.union([sitePathSchema, z.literal('')]),
  })
  .refine(needsPath, pathIssue)

export const statInputSchema = z.object({
  value: z.int(CONTENT_MESSAGES.wholeNumber).min(0, CONTENT_MESSAGES.wholeNumber).max(STAT_VALUE_MAX),
  suffix: optionalText(STAT_SUFFIX_MAX_LENGTH),
  label: requiredText(TEXT_LIMITS.short),
})

export const facilityInputSchema = z.object({
  tag: requiredText(TEXT_LIMITS.short),
  title: requiredText(TEXT_LIMITS.title),
  description: requiredText(TEXT_LIMITS.line),
  imageId: imageIdSchema,
})

/** Quality points and About values share a shape. */
export const iconCardInputSchema = z.object({
  icon: z.enum(ContentIcon),
  title: requiredText(TEXT_LIMITS.short),
  description: requiredText(TEXT_LIMITS.line),
})

export const specialityInputSchema = z.object({
  name: requiredText(TEXT_LIMITS.short),
  slug: z.string().trim().regex(SLUG_PATTERN, CONTENT_MESSAGES.slug),
  icon: z.enum(ContentIcon),
  group: z.enum(SpecialityGroup),
  summary: requiredText(TEXT_LIMITS.line),
  description: richTextDocSchema,
  highlights: z
    .array(requiredText(TEXT_LIMITS.short))
    .max(SPECIALITY_HIGHLIGHTS_MAX, CONTENT_MESSAGES.tooMany(SPECIALITY_HIGHLIGHTS_MAX)),
})

export const testimonialInputSchema = z.object({
  quote: requiredText(TEXT_LIMITS.paragraph),
  name: requiredText(TEXT_LIMITS.short),
  role: requiredText(TEXT_LIMITS.short),
})

export const faqInputSchema = z.object({
  question: requiredText(TEXT_LIMITS.title),
  answer: requiredText(TEXT_LIMITS.paragraph),
})

export const milestoneInputSchema = z.object({
  year: requiredText(TEXT_LIMITS.short),
  text: requiredText(TEXT_LIMITS.line),
})
