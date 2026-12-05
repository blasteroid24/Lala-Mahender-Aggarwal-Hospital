import type { ActionStatus } from '@/enums/admin'

/** What every admin server action returns to its form — plain data, never a database row. */
export type ActionResult = {
  status: ActionStatus
  message: string
  /** Public page showing what was saved — the toast offers a "View on site" link. */
  viewHref?: string
}
