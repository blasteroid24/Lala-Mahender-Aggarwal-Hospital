import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { StatusPill } from '@/components/admin/StatusPill'
import { UserAvatar } from '@/components/admin/shell/UserAvatar'
import { ACTIVITY_ACTION_META } from '@/constants/admin/activity'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AdminRoute } from '@/enums/admin'
import { formatDateTime } from '@/lib/admin-format'
import type { RecentChangesProps } from '@/types/admin/overview'
import { DOCK_ITEM_CLASS } from './dock-styles'

/** The latest changes, one quiet line each — the home dock's "Recent changes" menu. */
export function RecentChanges({ entries }: RecentChangesProps) {
  return (
    <div className="flex flex-col gap-1">
      {entries.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">{OVERVIEW_COPY.noActivity}</p>}
      <ol className="flex flex-col">
        {entries.map((entry, index) => {
          const { label, tone } = ACTIVITY_ACTION_META[entry.action]
          return (
            <li
              key={entry.id}
              className={`${DOCK_ITEM_CLASS} items-start hover:bg-transparent`}
              style={{ '--i': index } as CSSProperties}
            >
              <UserAvatar name={entry.userName} size="sm" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="line-clamp-2 text-sm">
                  <span className="font-semibold">{entry.userName}</span>{' '}
                  <span className="text-muted-foreground">{entry.summary}</span>
                </p>
                <div className="flex items-center gap-2">
                  <StatusPill tone={tone}>{label}</StatusPill>
                  <time dateTime={entry.at} className="truncate text-xs text-muted-foreground">
                    {formatDateTime(entry.at)}
                  </time>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <Link
        href={AdminRoute.ActivityLog}
        className={`${DOCK_ITEM_CLASS} justify-center text-sm font-medium text-primary`}
        style={{ '--i': entries.length } as CSSProperties}
      >
        {OVERVIEW_COPY.viewAll}{' '}
        <ArrowUpRight
          className="size-4 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5"
          aria-hidden
        />
      </Link>
    </div>
  )
}
