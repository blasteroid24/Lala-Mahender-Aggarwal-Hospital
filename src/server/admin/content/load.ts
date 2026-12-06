import 'server-only'
import { db } from '@/db'
import { AccessLevel, type AdminModule } from '@/enums/admin'
import type { SettingKey } from '@/enums/content'
import { hasAccess } from '@/lib/permissions'
import { mediaPreviews } from '@/server/admin/media'
import { requirePermission } from '@/server/auth/session'
import { readSetting } from '@/server/content/settings'
import type { ListEntity, ListItem, MediaPreviewMap } from '@/types/admin/content'
import type { SettingValue } from '@/types/settings'
import { LIST_CONFIG } from './lists'
import { listRows } from './repository'
import { settingImageIds } from './settings'

// Editor pages read straight from the database (not the public cache), so they always show the latest save.

/** Every item of a list, hidden ones included, in display order. */
export async function loadListItems<E extends ListEntity>(entity: E): Promise<ListItem<E>[]> {
  const rows = await listRows(db, entity)
  const config = LIST_CONFIG[entity]
  return rows.map((row) => ({ id: row.id, isActive: row.isActive, values: config.toValues(row as never) }))
}

export function loadSettingValue<K extends SettingKey>(key: K): Promise<SettingValue<K>> {
  return readSetting(key)
}

/** Previews of the images a screen's lists and settings point at. */
export function loadPreviews(lists: ListItem<ListEntity>[][], settings: object[] = []): Promise<MediaPreviewMap> {
  const fromLists = lists.flat().map((item) => ('imageId' in item.values ? item.values.imageId : null))
  return mediaPreviews([...fromLists, ...settings.flatMap((value) => settingImageIds(value))])
}

/** Opens an editor page: View access is required, Edit decides whether the forms can save. */
export async function openEditor(module: AdminModule) {
  const admin = await requirePermission(module, AccessLevel.View)
  return { canEdit: hasAccess(admin, module, AccessLevel.Edit) }
}

/** How many items of a list are on the website and how many are hidden. */
export async function countListItems(entity: ListEntity) {
  const rows = await listRows(db, entity)
  const visible = rows.filter((row) => row.isActive).length
  return { visible, hidden: rows.length - visible }
}
