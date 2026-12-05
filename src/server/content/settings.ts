import 'server-only'
import { eq } from 'drizzle-orm'
import type { Metadata } from 'next'
import { cacheLife, cacheTag } from 'next/cache'
import { ICONS } from '@/constants/seo'
import { db } from '@/db'
import { settings } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import { SettingKey } from '@/enums/content'
import { settingSchemas } from '@/schemas/settings'
import { getImages, pickImage } from '@/server/content/media'
import { publicUrl } from '@/server/storage'
import type { AboutIntro } from '@/types/content'
import type { SettingValue, SiteSettings } from '@/types/settings'

/** One settings value straight from the database, validated. For scripts, which run outside Next's cache. */
export async function readSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  const [row] = await db.select({ value: settings.value }).from(settings).where(eq(settings.key, key))
  if (!row) throw new Error(`Setting "${key}" is missing — run \`pnpm db:seed\``)
  return settingSchemas[key].parse(row.value) as SettingValue<K>
}

/** One settings value, validated against its schema. Throws if the row is missing (database not seeded). */
export async function getSetting<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Settings)
  return readSetting(key)
}

/** Branding, contact, hours and socials — what the header, footer and contact blocks need. */
export async function getSiteSettings(): Promise<SiteSettings> {
  const [branding, contact, hours, socials] = await Promise.all([
    getSetting(SettingKey.Branding),
    getSetting(SettingKey.Contact),
    getSetting(SettingKey.Hours),
    getSetting(SettingKey.Socials),
  ])
  const logo = pickImage(await getImages([branding.logoImageId]), branding.logoImageId)
  return { branding, contact, hours, socials, logoSrc: logo?.src ?? null }
}

/** Browser-tab and home-screen icons: the ones made from the uploaded logo, or the built-in ones. */
export async function getSiteIcons(): Promise<Metadata['icons']> {
  const { icons } = await getSetting(SettingKey.Branding)
  return icons ? { icon: publicUrl(icons.favicon), apple: publicUrl(icons.apple) } : ICONS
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
