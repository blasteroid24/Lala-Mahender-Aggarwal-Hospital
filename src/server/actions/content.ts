'use server'

import 'server-only'
import { z } from 'zod'
import { AccessLevel } from '@/enums/admin'
import { ContentEntity, SettingKey } from '@/enums/content'
import { LIST_CONFIG } from '@/server/admin/content/lists'
import { SETTING_CONFIG } from '@/server/admin/content/settings'
import { listVersions } from '@/server/admin/content/versions'
import { requireActionPermission } from '@/server/auth/session'
import type { VersionEntry, VersionsQuery } from '@/types/admin/content'

// Content is changed only through drafts + Publish (server/actions/drafts.ts, D-050). What stays here is read-only:
// an item's saved versions, for the History panel (restoring one makes a draft).

const versionsSchema = z.object({ entity: z.enum(ContentEntity), entityId: z.string().min(1) })

/** Who may see an item's history: anyone who can view its section. */
function moduleOf(entity: ContentEntity, entityId: string) {
  if (entity !== ContentEntity.Setting) return LIST_CONFIG[entity].module
  const key = z.enum(SettingKey).parse(entityId)
  return SETTING_CONFIG[key].module
}

export async function getVersions(input: VersionsQuery): Promise<VersionEntry[]> {
  const { entity, entityId } = versionsSchema.parse(input)
  await requireActionPermission(moduleOf(entity, entityId), AccessLevel.View)
  return listVersions(entity, entityId)
}
