import 'server-only'
import { asc, eq } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/db'
import { specialities } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import { richTextToPlain } from '@/lib/rich-text'
import type { Speciality } from '@/types/content'

/** Drives the homepage Centres tabs, the help-card search, the footer list and /specialities. */
export async function getSpecialities(): Promise<Speciality[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Specialities)

  const rows = await db
    .select({
      id: specialities.id,
      slug: specialities.slug,
      name: specialities.name,
      icon: specialities.icon,
      group: specialities.group,
      summary: specialities.summary,
      description: specialities.description,
      highlights: specialities.highlights,
    })
    .from(specialities)
    .where(eq(specialities.isActive, true))
    .orderBy(asc(specialities.position))
  return rows.map((row) => ({ ...row, descriptionText: richTextToPlain(row.description) }))
}
