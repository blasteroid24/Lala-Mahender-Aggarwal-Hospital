import 'server-only'
import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { media, settings } from '@/db/schema'
import { AdminModule } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import { AppRoute } from '@/enums/routes'
import { generateBrandIcons } from '@/server/admin/media'
import type { DbExecutor } from '@/types/db'
import type { SettingValue } from '@/types/settings'

const IMAGE_ID_FIELD = /ImageId$/

type SettingConfig = {
  module: AdminModule
  /** Public page that shows it ("View on site" after a save). */
  viewHref: AppRoute
}

/** Who may edit each setting and where it shows. Every setting is cached under `CacheTag.Settings`. */
export const SETTING_CONFIG: Record<SettingKey, SettingConfig> = {
  [SettingKey.Branding]: { module: AdminModule.Branding, viewHref: AppRoute.Home },
  [SettingKey.Seo]: { module: AdminModule.Branding, viewHref: AppRoute.Home },
  [SettingKey.Contact]: { module: AdminModule.Contact, viewHref: AppRoute.Contact },
  [SettingKey.Hours]: { module: AdminModule.Contact, viewHref: AppRoute.Contact },
  [SettingKey.Socials]: { module: AdminModule.Contact, viewHref: AppRoute.Contact },
  [SettingKey.ContactHero]: { module: AdminModule.Contact, viewHref: AppRoute.Contact },
  [SettingKey.AboutIntro]: { module: AdminModule.AboutPage, viewHref: AppRoute.About },
  [SettingKey.HomeHeadings]: { module: AdminModule.HomeSections, viewHref: AppRoute.Home },
  [SettingKey.SpecialitiesHero]: { module: AdminModule.Specialities, viewHref: AppRoute.Specialities },
}

/** Image ids among a list item's values (`imageId`). */
export const listImageIds = (values: object) =>
  'imageId' in values && (typeof values.imageId === 'string' || values.imageId === null) ? [values.imageId] : []

/** Image ids inside a setting value: every `…ImageId` field. */
export function settingImageIds(value: object): (string | null)[] {
  return Object.entries(value).flatMap(([field, id]) =>
    IMAGE_ID_FIELD.test(field) && (typeof id === 'string' || id === null) ? [id] : [],
  )
}

export async function writeSetting(executor: DbExecutor, key: SettingKey, value: unknown, userId: string) {
  await executor.update(settings).set({ value, updatedBy: userId }).where(eq(settings.key, key))
}

/**
 * Values the server fills in rather than the form: the favicon/Apple icon are regenerated whenever the logo
 * changes, and kept otherwise.
 */
export async function withDerivedFields<K extends SettingKey>(
  key: K,
  value: SettingValue<K>,
  previous: SettingValue<K>,
): Promise<SettingValue<K>> {
  if (key !== SettingKey.Branding) return value
  const next = value as SettingValue<SettingKey.Branding>
  const before = previous as SettingValue<SettingKey.Branding>
  if (next.logoImageId === before.logoImageId) return { ...next, icons: before.icons } as SettingValue<K>
  if (!next.logoImageId) return { ...next, icons: null } as SettingValue<K>
  const [logo] = await db.select({ key: media.key }).from(media).where(eq(media.id, next.logoImageId))
  return { ...next, icons: logo ? await generateBrandIcons(logo) : null } as SettingValue<K>
}
