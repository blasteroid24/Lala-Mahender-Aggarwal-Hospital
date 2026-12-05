import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { StatusPill } from '@/components/admin/StatusPill'
import { UserAvatar } from '@/components/admin/shell/UserAvatar'
import { ACTIVITY_ACTION_META } from '@/constants/admin/activity'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AdminRoute } from '@/enums/admin'
import { formatDateTime } from '@/lib/admin-format'
import type { RecentChangesProps } from '@/types/admin/overview'

/** The latest changes, folded away until opened — one quiet line each. */
export function RecentChanges({ entries }: RecentChangesProps) {
  return (
    <details className="glass group rounded-[1.75rem] p-5 md:px-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
        {OVERVIEW_COPY.recentChanges(entries.length)}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-4 flex flex-col gap-4">
        {entries.length === 0 && <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.noActivity}</p>}
        <ol className="flex flex-col">
          {entries.map((entry) => {
            const { label, tone } = ACTIVITY_ACTION_META[entry.action]
            return (
              <li
                key={entry.id}
                className="flex items-start gap-3 border-t border-glass-border py-3 first:border-t-0 first:pt-0 last:pb-0"
              >
                <UserAvatar name={entry.userName} size="sm" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="truncate text-sm">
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
          className="inline-flex items-center gap-1 self-start text-sm text-primary hover:underline"
        >
          {OVERVIEW_COPY.viewAll} <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </details>
  )
}
