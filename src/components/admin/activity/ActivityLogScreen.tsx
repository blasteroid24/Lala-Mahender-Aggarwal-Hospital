import Link from 'next/link'
import { History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from '@/components/admin/EmptyState'
import { StatusPill } from '@/components/admin/StatusPill'
import { UserAvatar } from '@/components/admin/shell/UserAvatar'
import { ACTIVITY_ACTION_META, ACTIVITY_COPY, ACTIVITY_SCOPE_LABELS } from '@/constants/admin/activity'
import { activityHref } from '@/lib/activity'
import { formatDateTime } from '@/lib/admin-format'
import type { ActivityLogScreenProps } from '@/types/admin/activity'
import { ActivityFiltersForm } from './ActivityFiltersForm'

/** /admin/activity — every change, newest first, filterable by person, section and date (D-017). */
export function ActivityLogScreen({ result, filters, users }: ActivityLogScreenProps) {
  const isFiltered = Boolean(filters.userId || filters.scope || filters.from || filters.to)
  const empty = isFiltered ? ACTIVITY_COPY.noMatches : ACTIVITY_COPY.empty

  return (
    <div className="flex flex-col gap-4">
      <section className="glass rounded-2xl p-4">
        <ActivityFiltersForm filters={filters} users={users} />
      </section>
      <section className="glass rounded-2xl p-2">
        {result.entries.length === 0 ? (
          <EmptyState icon={History} title={empty.title} description={empty.description} />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{ACTIVITY_COPY.columns.when}</TableHead>
                <TableHead>{ACTIVITY_COPY.columns.who}</TableHead>
                <TableHead>{ACTIVITY_COPY.columns.section}</TableHead>
                <TableHead>{ACTIVITY_COPY.columns.change}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.entries.map((entry) => {
                const { label, tone } = ACTIVITY_ACTION_META[entry.action]
                return (
                  <TableRow key={entry.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      <time dateTime={entry.at}>{formatDateTime(entry.at)}</time>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        <UserAvatar name={entry.userName} size="sm" />
                        <span className="font-medium">{entry.userName}</span>
                      </span>
                    </TableCell>
                    <TableCell>{ACTIVITY_SCOPE_LABELS[entry.scope]}</TableCell>
                    <TableCell>
                      <span className="flex flex-wrap items-center gap-2">
                        <StatusPill tone={tone}>{label}</StatusPill>
                        <span className="text-muted-foreground">{entry.summary}</span>
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </section>
      {(result.page > 1 || result.hasNext) && (
        <nav className="flex items-center justify-between" aria-label={ACTIVITY_COPY.pageOf(result.page)}>
          <Button
            variant="outline"
            nativeButton={false}
            disabled={result.page <= 1}
            render={<Link href={activityHref({ ...filters, page: Math.max(1, result.page - 1) })} />}
          >
            {ACTIVITY_COPY.previous}
          </Button>
          <span className="text-sm text-muted-foreground">{ACTIVITY_COPY.pageOf(result.page)}</span>
          <Button
            variant="outline"
            nativeButton={false}
            disabled={!result.hasNext}
            render={<Link href={activityHref({ ...filters, page: result.page + 1 })} />}
          >
            {ACTIVITY_COPY.next}
          </Button>
        </nav>
      )}
    </div>
  )
}
