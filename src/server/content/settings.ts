import 'server-only'
import { eq } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/db'
import { settings } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import { SettingKey } from '@/enums/content'
import { settingSchemas } from '@/schemas/settings'
import { getImages, pickImage } from '@/server/content/media'
import type { AboutIntro } from '@/types/content'
import type { SettingValue, SiteSettings } from '@/types/settings'

/** One settings value, validated against its schema. Throws if the row is missing (database not seeded). */
export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Settings)

  const [row] = await db.select({ value: settings.value }).from(settings).where(eq(settings.key, key))
  if (!row) throw new Error(`Setting "${key}" is missing — run \`npm run db:seed\``)
  return settingSchemas[key].parse(row.value) as SettingValue<K>
}

/** Branding, contact, hours and socials — what the header, footer and contact blocks need. */
export async function getSiteSettings(): Promise<SiteSettings> {
  const [branding, contact, hours, socials] = await Promise.all([
    getSetting(SettingKey.Branding),
    getSetting(SettingKey.Contact),
    getSetting(SettingKey.Hours),
    getSetting(SettingKey.Socials),
  ])
  return { branding, contact, hours, socials }
}

export async function getAboutIntro(): Promise<AboutIntro> {
  const { primaryImageId, secondaryImageId, ...copy } = await getSetting(SettingKey.AboutIntro)
  const images = await getImages([primaryImageId, secondaryImageId])
  return {
    ...copy,
    primaryImage: pickImage(images, primaryImageId),
    secondaryImage: pickImage(images, secondaryImageId),
  }
}
