import { Badge } from '@/components/ui/badge'
import { MODULE_LABELS, USERS_COPY } from '@/constants/admin/users'
import { editableModules, isSuperAdmin } from '@/lib/permissions'
import type { UserPermissionsSummaryProps } from '@/types/admin/users'

/** Expanded row: which sections this user can edit. */
export function UserPermissionsSummary({ user }: UserPermissionsSummaryProps) {
  const editsEverything = isSuperAdmin(user.role)
  const modules = editableModules(user.permissions)
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{USERS_COPY.canEdit}</span>
      {editsEverything && <span>{USERS_COPY.editsEverything}</span>}
      {!editsEverything && modules.length === 0 && <span>{USERS_COPY.noModules}</span>}
      {!editsEverything && modules.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {modules.map((module) => (
            <li key={module}>
              <Badge variant="outline">{MODULE_LABELS[module]}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
