import 'server-only'
import { revalidateTag } from 'next/cache'
import type { CacheTag } from '@/enums/cache'

/** Expire cached content right away, so the next visit renders fresh data. Called by every admin mutation (stage 5). */
export function revalidateContent(...tags: CacheTag[]) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 })
}
