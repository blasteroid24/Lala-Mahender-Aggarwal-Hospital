import 'server-only'
import { and, asc, desc, eq, gte, lt, type SQL } from 'drizzle-orm'
import { ACTIVITY_PAGE_SIZE } from '@/constants/admin/activity'
import { ADMIN_UTC_OFFSET, MS_PER_DAY } from '@/constants/admin/format'
import { db } from '@/db'
import { activityLog, user } from '@/db/schema'
import { firstParam } from '@/lib/admin-format'
import { activityFiltersSchema } from '@/schemas/activity'
import { AdminSearchParam } from '@/enums/admin'
import type {
  ActivityEntry,
  ActivityFilters,
  ActivityPage,
  ActivityUserOption,
  NewActivity,
} from '@/types/admin/activity'
import type { SearchParams } from '@/types/admin/auth'
import type { DbExecutor } from '@/types/db'

/** Record a change (D-017). Pass the transaction that makes the change so both commit or neither does. */
export async function logActivity(executor: DbExecutor, entry: NewActivity) {
  await executor.insert(activityLog).values(entry)
}

const startOfDay = (date: string) => new Date(`${date}T00:00:00${ADMIN_UTC_OFFSET}`)

function whereFor(filters: ActivityFilters): SQL | undefined {
  const conditions: SQL[] = []
  if (filters.userId) conditions.push(eq(activityLog.userId, filters.userId))
  if (filters.scope) conditions.push(eq(activityLog.scope, filters.scope))
  if (filters.from) conditions.push(gte(activityLog.createdAt, startOfDay(filters.from)))
  // "To" includes the whole day
  if (filters.to) conditions.push(lt(activityLog.createdAt, new Date(startOfDay(filters.to).getTime() + MS_PER_DAY)))
  return conditions.length > 0 ? and(...conditions) : undefined
}

async function selectEntries(where: SQL | undefined, limit: number, offset: number): Promise<ActivityEntry[]> {
  const rows = await db
    .select({
      id: activityLog.id,
      userName: user.name,
      action: activityLog.action,
      scope: activityLog.scope,
      summary: activityLog.summary,
      createdAt: activityLog.createdAt,
    })
    .from(activityLog)
    .innerJoin(user, eq(user.id, activityLog.userId))
    .where(where)
    .orderBy(desc(activityLog.createdAt), desc(activityLog.id))
    .limit(limit)
    .offset(offset)
  return rows.map(({ createdAt, ...row }) => ({ ...row, at: createdAt.toISOString() }))
}

/** One page of the activity log, newest first. Reads one extra row to know whether an older page exists. */
export async function listActivity(filters: ActivityFilters): Promise<ActivityPage> {
  const offset = (filters.page - 1) * ACTIVITY_PAGE_SIZE
  const rows = await selectEntries(whereFor(filters), ACTIVITY_PAGE_SIZE + 1, offset)
  return { entries: rows.slice(0, ACTIVITY_PAGE_SIZE), page: filters.page, hasNext: rows.length > ACTIVITY_PAGE_SIZE }
}

export async function recentActivity(limit: number): Promise<ActivityEntry[]> {
  return selectEntries(undefined, limit, 0)
}

/** Everyone who could appear in the log, for the "Person" filter. */
export async function listActivityUsers(): Promise<ActivityUserOption[]> {
  return db.select({ id: user.id, name: user.name }).from(user).orderBy(asc(user.name))
}

/** Read the filters from the page's query string. */
export async function readActivityFilters(searchParams: SearchParams): Promise<ActivityFilters> {
  const params = await searchParams
  const parsed = activityFiltersSchema.parse(
    Object.fromEntries(Object.values(AdminSearchParam).map((key) => [key, firstParam(params[key])])),
  )
  return {
    userId: parsed[AdminSearchParam.User],
    scope: parsed[AdminSearchParam.Module],
    from: parsed[AdminSearchParam.From],
    to: parsed[AdminSearchParam.To],
    page: parsed[AdminSearchParam.Page],
  }
}
