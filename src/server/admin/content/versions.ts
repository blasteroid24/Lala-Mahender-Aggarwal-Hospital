import 'server-only'
import { and, count, desc, eq, notInArray } from 'drizzle-orm'
import { BASELINE_OFFSET_MS, VERSION_HISTORY_LIMIT } from '@/constants/admin/content'
import { db } from '@/db'
import { contentVersions, user } from '@/db/schema'
import type { ContentEntity } from '@/enums/content'
import type { VersionEntry } from '@/types/admin/content'
import type { DbExecutor } from '@/types/db'

type NewVersion = { entity: ContentEntity; entityId: string; snapshot: unknown; userId: string }

/** Saves what the item looks like now and drops versions beyond the last 10 (D-008). Call inside the save's
 *  transaction. */
export async function recordVersion(executor: DbExecutor, { entity, entityId, snapshot, userId }: NewVersion) {
  // Set here, not by the database: Postgres `now()` is the same for a whole transaction, which would tie this
  // version with the baseline written just before it
  await executor
    .insert(contentVersions)
    .values({ entity, entityId, snapshot, createdBy: userId, createdAt: new Date() })
  const keep = executor
    .select({ id: contentVersions.id })
    .from(contentVersions)
    .where(and(eq(contentVersions.entity, entity), eq(contentVersions.entityId, entityId)))
    .orderBy(desc(contentVersions.createdAt), desc(contentVersions.id))
    .limit(VERSION_HISTORY_LIMIT)
  await executor
    .delete(contentVersions)
    .where(
      and(
        eq(contentVersions.entity, entity),
        eq(contentVersions.entityId, entityId),
        notInArray(contentVersions.id, keep),
      ),
    )
}

/** Before the first edit of an item that has no history yet (seeded content), keep how it looked, so that edit
 *  can be undone too. */
export async function ensureBaseline(
  executor: DbExecutor,
  version: Omit<NewVersion, 'userId'> & { userId: string | null },
) {
  const [{ value }] = await executor
    .select({ value: count() })
    .from(contentVersions)
    .where(and(eq(contentVersions.entity, version.entity), eq(contentVersions.entityId, version.entityId)))
  if (value > 0) return
  await executor.insert(contentVersions).values({
    entity: version.entity,
    entityId: version.entityId,
    snapshot: version.snapshot,
    createdBy: version.userId,
    // Clearly earlier than the save that follows in the same transaction, so it sorts as the older version
    createdAt: new Date(Date.now() - BASELINE_OFFSET_MS),
  })
}

/** Newest first; the first entry is what's live now. */
export async function listVersions(entity: ContentEntity, entityId: string): Promise<VersionEntry[]> {
  const rows = await db
    .select({
      id: contentVersions.id,
      createdAt: contentVersions.createdAt,
      byName: user.name,
      snapshot: contentVersions.snapshot,
    })
    .from(contentVersions)
    .leftJoin(user, eq(user.id, contentVersions.createdBy))
    .where(and(eq(contentVersions.entity, entity), eq(contentVersions.entityId, entityId)))
    .orderBy(desc(contentVersions.createdAt), desc(contentVersions.id))
    .limit(VERSION_HISTORY_LIMIT)
  return rows.map(({ createdAt, ...row }) => ({ ...row, at: createdAt.toISOString() }))
}

export async function findVersion(id: string) {
  const [row] = await db.select().from(contentVersions).where(eq(contentVersions.id, id))
  return row ?? null
}
