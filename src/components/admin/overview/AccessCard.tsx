import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { MODULE_LABELS } from '@/constants/admin/users'
import { AdminRoute } from '@/enums/admin'
import type { AccessCardProps } from '@/types/admin/overview'
import { AccentCard } from './AccentCard'
import { BigFigure } from './BigFigure'

const { access: copy } = OVERVIEW_COPY

/** Everyone except super admins: the sections they can edit. */
export function AccessCard({ access }: AccessCardProps) {
  return (
    <AccentCard title={copy.title} href={AdminRoute.Profile} linkLabel={copy.link}>
      <BigFigure value={access.editable.length} line1={copy.unit} line2={copy.unitLine2} />
      {access.editable.length === 0 ? (
        <p className="mt-auto text-sm text-white/80">{copy.none}</p>
      ) : (
        <ul className="mt-auto flex flex-wrap gap-2">
          {access.editable.map((module) => (
            <li key={module} className="rounded-full px-3 py-1 text-sm ring-1 ring-white/25">
              {MODULE_LABELS[module]}
            </li>
          ))}
        </ul>
      )}
    </AccentCard>
  )
}
