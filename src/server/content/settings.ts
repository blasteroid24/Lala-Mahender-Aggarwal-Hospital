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
import { publicUrl } from '@/server/storage'
import type { SettingValue } from '@/types/settings'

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

/** Browser-tab and home-screen icons: the ones made from the uploaded logo, or the built-in ones. */
export async function getSiteIcons(): Promise<Metadata['icons']> {
  const { icons } = await getSetting(SettingKey.Branding)
  return icons ? { icon: publicUrl(icons.favicon), apple: publicUrl(icons.apple) } : ICONS
}
