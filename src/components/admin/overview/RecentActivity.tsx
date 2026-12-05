import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { StatusPill } from '@/components/admin/StatusPill'
import { UserAvatar } from '@/components/admin/shell/UserAvatar'
import { ACTIVITY_ACTION_META } from '@/constants/admin/activity'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AdminRoute } from '@/enums/admin'
import { formatDateTime } from '@/lib/admin-format'
import type { RecentActivityProps } from '@/types/admin/overview'

/** The latest changes, newest first — one quiet line each. */
export function RecentActivity({ entries, canViewAll }: RecentActivityProps) {
  return (
    <section aria-labelledby="overview-activity" className="glass flex flex-col gap-5 rounded-[1.75rem] p-6 md:p-7">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="overview-activity" className="text-xl font-bold">
            {OVERVIEW_COPY.activityHeading}
          </h2>
          <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.activityDescription}</p>
        </div>
        {canViewAll && (
          <Link
            href={AdminRoute.ActivityLog}
            aria-label={OVERVIEW_COPY.viewAll}
            title={OVERVIEW_COPY.viewAll}
            className="grid size-11 shrink-0 place-items-center rounded-full ring-1 ring-glass-border transition-colors hover:bg-glass-3"
          >
            <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        )}
      </div>
      {entries.length === 0 && <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.noActivity}</p>}
      <ol className="flex flex-col">
        {entries.map((entry) => {
          const { label, tone } = ACTIVITY_ACTION_META[entry.action]
          return (
            <li
              key={entry.id}
              className="flex items-center gap-3 border-t border-glass-border py-3 first:border-t-0 first:pt-0 last:pb-0"
            >
              <UserAvatar name={entry.userName} size="sm" />
              <p className="min-w-0 flex-1 truncate text-sm">
                <span className="font-semibold">{entry.userName}</span>{' '}
                <span className="text-muted-foreground">{entry.summary}</span>
              </p>
              <StatusPill tone={tone}>{label}</StatusPill>
              <time
                dateTime={entry.at}
                className="hidden w-36 shrink-0 text-right text-xs text-muted-foreground sm:block"
              >
                {formatDateTime(entry.at)}
              </time>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
