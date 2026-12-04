import { z } from 'zod'
import { HERO_MAX_CTAS } from '@/constants/content'
import { LinkAction } from '@/enums/content'

/** A button on a hero slide. `href` is only used (and required) for internal links. */
export const heroCtaSchema = z
  .object({
    label: z.string().trim().min(1),
    action: z.enum(LinkAction),
    href: z.string().startsWith('/').optional(),
  })
  .refine((cta) => cta.action !== LinkAction.InternalLink || Boolean(cta.href), {
    message: 'Internal links need a path',
    path: ['href'],
  })

export const heroCtasSchema = z.array(heroCtaSchema).max(HERO_MAX_CTAS)
