import { ProgressMeter } from '@/components/admin/ProgressMeter'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { ROLE_LABELS } from '@/constants/admin/users'
import { AdminRoute } from '@/enums/admin'
import type { TeamCardProps } from '@/types/admin/overview'
import { AccentCard } from './AccentCard'
import { BigFigure } from './BigFigure'

const PERCENT = 100
const { team: copy } = OVERVIEW_COPY

/** Super admins: how many people can sign in, split by role, and open invites. */
export function TeamCard({ team }: TeamCardProps) {
  return (
    <AccentCard title={copy.title} href={AdminRoute.Users} linkLabel={copy.link}>
      <BigFigure value={team.active} line1={copy.unit} line2={copy.unitLine2} />
      <div className="mt-auto flex flex-col gap-4">
        {team.byRole.map(({ role, count }) => (
          <ProgressMeter
            key={role}
            tone="light"
            label={ROLE_LABELS[role]}
            valueLabel={String(count)}
            percent={team.active ? (count / team.active) * PERCENT : 0}
          />
        ))}
        {team.pending > 0 && <p className="text-sm text-white/75">{copy.pending(team.pending)}</p>}
      </div>
    </AccentCard>
  )
}
