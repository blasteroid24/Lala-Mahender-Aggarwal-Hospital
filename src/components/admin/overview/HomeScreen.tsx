import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, History, MousePointerClick, Zap } from 'lucide-react'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AdminRoute } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'
import { formatDateTime } from '@/lib/admin-format'
import { cn } from '@/lib/utils'
import type { HomeScreenProps } from '@/types/admin/overview'
import { DockMenu } from './DockMenu'
import { DockLabel } from './DockLabel'
import { DOCK_ICON_CLASS, DOCK_ITEM_CLASS, DOCK_TILE_CLASS } from './dock-styles'
import { RecentChanges } from './RecentChanges'

/**
 * /admin — a small greeting over the backdrop, and a dock at the bottom: Edit website, Quick tasks and Recent
 * changes (each springs a menu up), View website.
 */
export function HomeScreen({ firstName, tasks, pendingChanges, recentChanges }: HomeScreenProps) {
  const last = recentChanges?.[0]
  return (
    <div className="flex min-h-[calc(100svh-6.5rem)] flex-col gap-6">
      <section
        aria-labelledby="home-greeting"
        className="home-rise glass glass-hero flex max-w-md flex-col gap-2 rounded-[1.5rem] p-5 md:p-6"
      >
        <h2 id="home-greeting" className="text-2xl font-bold md:text-3xl">
          {OVERVIEW_COPY.greeting(firstName)}
        </h2>
        <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.intro}</p>
        {tasks.length === 0 && <p className="text-sm text-muted-foreground">{OVERVIEW_COPY.noTasks}</p>}
      </section>

      {/* Phones: one row of equal slots (a hotbar) over the home indicator; wider screens: tiles centred */}
      <nav
        aria-label={OVERVIEW_COPY.dockLabel}
        className="home-dock sticky bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 mt-auto self-stretch sm:self-center"
      >
        <ul className="grid auto-cols-fr grid-flow-col gap-1.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5 sm:rounded-[1.75rem] sm:p-1.5">
          {pendingChanges !== null && (
            <li>
              <Link
                href={AdminRoute.Editor}
                className={cn(DOCK_TILE_CLASS, 'bg-primary/90 text-primary-foreground hover:bg-primary')}
              >
                <span className={cn(DOCK_ICON_CLASS, 'bg-white/20 text-current ring-white/25')}>
                  <MousePointerClick aria-hidden />
                </span>
                <DockLabel
                  label={OVERVIEW_COPY.editWebsite}
                  shortLabel={OVERVIEW_COPY.editShort}
                  hint={pendingChanges ? OVERVIEW_COPY.pendingHint(pendingChanges) : OVERVIEW_COPY.editHint}
                  hintClassName="opacity-80"
                />
                {pendingChanges > 0 && (
                  <span className="absolute -top-1.5 -right-1 grid size-5 place-items-center rounded-full bg-warning text-[0.7rem] font-bold text-background ring-2 ring-background sm:-right-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-warning/60" aria-hidden />
                    <span className="relative">{pendingChanges}</span>
                  </span>
                )}
              </Link>
            </li>
          )}
          {tasks.length > 0 && (
            <li>
              <DockMenu
                icon={<Zap aria-hidden />}
                label={OVERVIEW_COPY.tasksHeading}
                shortLabel={OVERVIEW_COPY.tasksShort}
                hint={OVERVIEW_COPY.tasksHint(tasks.length)}
                title={OVERVIEW_COPY.tasksHeading}
              >
                <ul className="flex flex-col">
                  {tasks.map((task, index) => (
                    <li key={task.href}>
                      <Link href={task.href} className={DOCK_ITEM_CLASS} style={{ '--i': index } as CSSProperties}>
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-glass-3 text-primary ring-1 ring-glass-border transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6">
                          <task.icon className="size-4" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">{task.label}</span>
                          <span className="block truncate text-xs text-muted-foreground">{task.hint}</span>
                        </span>
                        <ArrowRight
                          className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/item:translate-x-1"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </DockMenu>
            </li>
          )}
          {recentChanges && (
            <li>
              <DockMenu
                icon={<History aria-hidden />}
                label={OVERVIEW_COPY.recentTitle}
                shortLabel={OVERVIEW_COPY.recentShort}
                hint={last ? OVERVIEW_COPY.recentHint(formatDateTime(last.at)) : OVERVIEW_COPY.recentEmpty}
                title={OVERVIEW_COPY.recentChanges(recentChanges.length)}
              >
                <RecentChanges entries={recentChanges} />
              </DockMenu>
            </li>
          )}
          <li>
            <a href={AppRoute.Home} target="_blank" rel="noreferrer" className={DOCK_TILE_CLASS}>
              <span className={DOCK_ICON_CLASS}>
                <ArrowUpRight aria-hidden />
              </span>
              <DockLabel
                label={OVERVIEW_COPY.viewSite}
                shortLabel={OVERVIEW_COPY.viewSiteShort}
                hint={OVERVIEW_COPY.viewSiteHint}
              />
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}
