import type { ActivityAction } from '@/enums/admin'
import type { ActivityScope } from '@/types/admin/permissions'

/** What gets written to the activity log. */
export type NewActivity = {
  userId: string
  scope: ActivityScope
  action: ActivityAction
  entityId: string | null
  summary: string
}

/** One row as the panel shows it. */
export type ActivityEntry = {
  id: string
  userName: string
  action: ActivityAction
  scope: ActivityScope
  summary: string
  /** ISO date-time */
  at: string
}

/** Filters on /admin/activity, read from the query string. Dates are `YYYY-MM-DD` in Indian time. */
export type ActivityFilters = {
  userId: string | null
  scope: ActivityScope | null
  from: string | null
  to: string | null
  page: number
}

export type ActivityPage = { entries: ActivityEntry[]; page: number; hasNext: boolean }

export type ActivityUserOption = { id: string; name: string }

export type ActivityLogScreenProps = { result: ActivityPage; filters: ActivityFilters; users: ActivityUserOption[] }

export type ActivityFiltersFormProps = { filters: ActivityFilters; users: ActivityUserOption[] }
