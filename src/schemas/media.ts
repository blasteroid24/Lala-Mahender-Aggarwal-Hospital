import { z } from 'zod'
import { MEDIA_ACCEPTED_TYPES, MEDIA_MAX_BYTES, MEDIA_UPLOAD_PREFIX } from '@/constants/media'
import { TEXT_LIMITS } from '@/constants/content'
import { MEDIA_MESSAGES } from '@/constants/admin/media'
import { AdminModule } from '@/enums/admin'
import { requiredText } from './fields'

/** Alt text is required on every image (D-011). */
export const altTextSchema = requiredText(TEXT_LIMITS.title)

const uploadKeySchema = z.string().regex(new RegExp(`^${MEDIA_UPLOAD_PREFIX}/[0-9a-f-]{36}$`))

export const requestUploadSchema = z.object({
  contentType: z.enum(MEDIA_ACCEPTED_TYPES, MEDIA_MESSAGES.wrongType),
  bytes: z.int().positive().max(MEDIA_MAX_BYTES, MEDIA_MESSAGES.tooBig),
  module: z.enum(AdminModule),
})

export const finaliseUploadSchema = z.object({
  key: uploadKeySchema,
  originalName: z.string().trim().min(1).max(TEXT_LIMITS.title),
  alt: altTextSchema,
  module: z.enum(AdminModule),
  replaceId: z.uuid().optional(),
})

export const mediaAltSchema = z.object({ id: z.uuid(), alt: altTextSchema })
export const mediaIdSchema = z.object({ id: z.uuid() })
