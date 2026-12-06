import { z } from 'zod'
import { ActivityArea, AdminModule, AdminSearchParam } from '@/enums/admin'

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

const optional = <T extends z.ZodType>(schema: T) => schema.nullable().catch(null).default(null)

/** /admin/activity query string. Anything malformed is ignored rather than shown as an error. */
export const activityFiltersSchema = z.object({
  [AdminSearchParam.User]: optional(z.string().min(1)),
  [AdminSearchParam.Module]: optional(z.union([z.enum(AdminModule), z.enum(ActivityArea)])),
  [AdminSearchParam.From]: optional(z.string().regex(ISO_DATE)),
  [AdminSearchParam.To]: optional(z.string().regex(ISO_DATE)),
  [AdminSearchParam.Page]: z.coerce.number().int().min(1).catch(1).default(1),
})
