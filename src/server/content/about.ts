import 'server-only'
import { asc, eq } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/db'
import { aboutValues, milestones } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import type { AboutValue, Milestone } from '@/types/content'

export async function getAboutValues(): Promise<AboutValue[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.AboutValues)

  return db
    .select({
      id: aboutValues.id,
      title: aboutValues.title,
      description: aboutValues.description,
      icon: aboutValues.icon,
    })
    .from(aboutValues)
    .where(eq(aboutValues.isActive, true))
    .orderBy(asc(aboutValues.position))
}

export async function getMilestones(): Promise<Milestone[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Milestones)

  return db
    .select({ id: milestones.id, year: milestones.year, text: milestones.text })
    .from(milestones)
    .where(eq(milestones.isActive, true))
    .orderBy(asc(milestones.position))
}
