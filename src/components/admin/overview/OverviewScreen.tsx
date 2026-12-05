import { cn } from '@/lib/utils'
import type { OverviewScreenProps } from '@/types/admin/overview'
import { AccessCard } from './AccessCard'
import { OverviewHero } from './OverviewHero'
import { RecentActivity } from './RecentActivity'
import { TeamCard } from './TeamCard'

/** /admin — one main card (what's on the website), then recent changes beside one filled card (team or access). */
export function OverviewScreen({ siteName, summary, recentActivity, team, access }: OverviewScreenProps) {
  return (
    <div className="flex flex-col gap-6">
      <OverviewHero siteName={siteName} summary={summary} canInvite={team !== null} />
      <div className={cn('grid gap-6', recentActivity && 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]')}>
        {recentActivity && <RecentActivity entries={recentActivity} canViewAll />}
        {team ? <TeamCard team={team} /> : <AccessCard access={access} />}
      </div>
    </div>
  )
}
