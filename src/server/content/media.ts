import 'server-only'
import { and, inArray, isNull } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/db'
import { media } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import { toImageAsset } from '@/server/media/resolve'
import type { ImageAsset } from '@/types/media'

/** Images referenced from settings (which have no foreign keys), resolved by id. Deleted images are left out. */
export async function getImages(ids: (string | null)[]): Promise<Record<string, ImageAsset>> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Media)

  const wanted = ids.filter((id): id is string => Boolean(id))
  if (!wanted.length) return {}
  const rows = await db
    .select()
    .from(media)
    .where(and(inArray(media.id, wanted), isNull(media.deletedAt)))
  return Object.fromEntries(
    rows.flatMap((row) => {
      const asset = toImageAsset(row)
      return asset ? [[row.id, asset]] : []
    }),
  )
}

/** Looks up an optional image id in the result of `getImages`. */
export const pickImage = (images: Record<string, ImageAsset>, id: string | null) => (id ? (images[id] ?? null) : null)
