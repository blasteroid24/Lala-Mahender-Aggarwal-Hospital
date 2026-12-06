import { AdminRoute, AdminSearchParam } from '@/enums/admin'
import type { ActivityFilters } from '@/types/admin/activity'

/** /admin/activity URL for a set of filters; empty filters and page 1 are left out. */
export function activityHref(filters: ActivityFilters): string {
  const params = new URLSearchParams()
  const entries: [AdminSearchParam, string | null][] = [
    [AdminSearchParam.User, filters.userId],
    [AdminSearchParam.Module, filters.scope],
    [AdminSearchParam.From, filters.from],
    [AdminSearchParam.To, filters.to],
    [AdminSearchParam.Page, filters.page > 1 ? String(filters.page) : null],
  ]
  for (const [key, value] of entries) if (value) params.set(key, value)
  const query = params.toString()
  return query ? `${AdminRoute.ActivityLog}?${query}` : AdminRoute.ActivityLog
}
