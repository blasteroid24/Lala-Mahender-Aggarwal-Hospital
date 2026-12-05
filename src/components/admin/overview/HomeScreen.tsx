import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AppRoute } from '@/enums/routes'
import { formatDateTime } from '@/lib/admin-format'
import type { HomeScreenProps } from '@/types/admin/overview'
import { RecentChanges } from './RecentChanges'

/** /admin — a greeting, the common jobs one click away, and the last change. Recent changes stay folded away. */
export function HomeScreen({ firstName, tasks, recentChanges }: HomeScreenProps) {
  const last = recentChanges?.[0]
  return (
    // Wide screens: the main card on the left, recent changes on the right, the emblem showing between them (D-050)
    <div className="flex flex-col gap-5 xl:grid xl:grid-cols-[minmax(0,34rem)_1fr_minmax(0,22rem)] xl:items-start">
      <section
        aria-labelledby="home-greeting"
        className="glass glass-hero flex flex-col gap-7 rounded-[1.75rem] p-6 md:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 id="home-greeting" className="text-3xl font-bold md:text-4xl">
              {OVERVIEW_COPY.greeting(firstName)}
            </h2>
            <p className="text-base text-muted-foreground">{OVERVIEW_COPY.intro}</p>
          </div>
          <Button
            size="lg"
            nativeButton={false}
            className="rounded-full bg-navy-900 px-5 text-white hover:bg-navy-800 dark:bg-white dark:text-navy-950 dark:hover:bg-white/90"
            render={<a href={AppRoute.Home} target="_blank" rel="noreferrer" />}
          >
            {OVERVIEW_COPY.viewSite} <ArrowUpRight aria-hidden />
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-muted-foreground">{OVERVIEW_COPY.tasksHeading}</h3>
          {tasks.length ? (
            <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-1">
              {tasks.map((task) => (
                <li key={task.href}>
                  <Link
                    href={task.href}
                    className="group flex items-center gap-4 rounded-2xl border border-glass-border bg-glass-1 p-4 transition-colors hover:bg-glass-3 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-glass-3 text-primary ring-1 ring-glass-border">
                      <task.icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{task.label}</span>
                      <span className="block truncate text-sm text-muted-foreground">{task.hint}</span>
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.noTasks}</p>
          )}
          {tasks.length > 0 && <p className="text-xs text-muted-foreground">{OVERVIEW_COPY.allPages}</p>}
        </div>

        {last && (
          <p className="border-t border-glass-border pt-4 text-sm text-muted-foreground">
            {OVERVIEW_COPY.lastChange(last.summary, last.userName, formatDateTime(last.at))}
          </p>
        )}
      </section>

      {recentChanges && (
        <div className="xl:col-start-3">
          <RecentChanges entries={recentChanges} />
        </div>
      )}
    </div>
  )
}
