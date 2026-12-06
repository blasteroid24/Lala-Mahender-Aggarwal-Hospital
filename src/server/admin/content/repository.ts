import 'server-only'
import { and, asc, count, eq, max, ne } from 'drizzle-orm'
import type { faqs } from '@/db/schema'
import type { DbExecutor } from '@/types/db'
import type { ListEntity } from '@/types/admin/content'
import { LIST_TABLES } from './lists'

type ListTables = typeof LIST_TABLES
type Row<E extends ListEntity> = ListTables[E]['$inferSelect']
type RowValues<E extends ListEntity> = Partial<ListTables[E]['$inferInsert']>

/** Any list table, seen through one of them. */
type BaseTable = typeof faqs

/**
 * Drizzle can't type a query over "one of ten tables", so these helpers see every list table through one
 * representative type. That is safe because they only touch the shared `listColumns` (id, position, isActive,
 * updatedBy) plus row values that `LIST_CONFIG[entity].toRow` built for that same table.
 */
const tableOf = (entity: ListEntity) => LIST_TABLES[entity] as unknown as BaseTable
const asBaseValues = (values: object) => values as Partial<BaseTable['$inferInsert']>

export async function listRows<E extends ListEntity>(executor: DbExecutor, entity: E): Promise<Row<E>[]> {
  const table = tableOf(entity)
  const rows = await executor.select().from(table).orderBy(asc(table.position))
  return rows as unknown as Row<E>[]
}

export async function findRow<E extends ListEntity>(
  executor: DbExecutor,
  entity: E,
  id: string,
): Promise<Row<E> | null> {
  const table = tableOf(entity)
  const [row] = await executor.select().from(table).where(eq(table.id, id))
  return (row as unknown as Row<E> | undefined) ?? null
}

/** Adds an item at the end of the list (with a given id when a deleted item is restored). */
export async function insertRow<E extends ListEntity>(
  executor: DbExecutor,
  entity: E,
  values: RowValues<E>,
  extra: { userId: string; isActive: boolean; id?: string },
): Promise<string> {
  const table = tableOf(entity)
  const [{ last }] = await executor.select({ last: max(table.position) }).from(table)
  const [row] = await executor
    .insert(table)
    .values({
      ...(asBaseValues(values) as BaseTable['$inferInsert']),
      ...(extra.id ? { id: extra.id } : {}),
      isActive: extra.isActive,
      updatedBy: extra.userId,
      position: (last ?? -1) + 1,
    })
    .returning({ id: table.id })
  return row.id
}

export async function updateRow<E extends ListEntity>(
  executor: DbExecutor,
  entity: E,
  id: string,
  values: RowValues<E>,
  extra: { userId: string; isActive?: boolean },
) {
  const table = tableOf(entity)
  await executor
    .update(table)
    .set({ ...asBaseValues(values), isActive: extra.isActive, updatedBy: extra.userId })
    .where(eq(table.id, id))
}

export async function deleteRow(executor: DbExecutor, entity: ListEntity, id: string) {
  const table = tableOf(entity)
  await executor.delete(table).where(eq(table.id, id))
}

/** Visible items other than `exceptId` — so hiding or deleting can't empty a list that needs items. */
export async function countOtherActive(executor: DbExecutor, entity: ListEntity, exceptId: string) {
  const table = tableOf(entity)
  const [{ value }] = await executor
    .select({ value: count() })
    .from(table)
    .where(and(eq(table.isActive, true), ne(table.id, exceptId)))
  return value
}

export async function setPositions(executor: DbExecutor, entity: ListEntity, ids: string[], userId: string) {
  const table = tableOf(entity)
  for (const [position, id] of ids.entries()) {
    await executor.update(table).set({ position, updatedBy: userId }).where(eq(table.id, id))
  }
}

export async function listIds(executor: DbExecutor, entity: ListEntity): Promise<string[]> {
  const table = tableOf(entity)
  const rows = await executor.select({ id: table.id }).from(table)
  return rows.map((row) => row.id)
}
