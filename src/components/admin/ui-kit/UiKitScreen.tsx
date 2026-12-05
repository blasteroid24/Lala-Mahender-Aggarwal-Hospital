import { MessageSquareQuote, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/admin/EmptyState'
import { SectionCard } from '@/components/admin/SectionCard'
import { StatusPill } from '@/components/admin/StatusPill'
import { UI_KIT_COPY, UI_KIT_PILLS } from '@/constants/admin/ui-kit'
import { ROLE_LABELS } from '@/constants/admin/users'
import { RolePreset } from '@/enums/admin'

/**
 * The shared building blocks that don't appear together anywhere else, for checking both themes at every width.
 * Forms, dialogs, sheets, tabs, lists and toasts are checked in Edit website, where they're all in use.
 */
export function UiKitScreen() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <SectionCard title={UI_KIT_COPY.buttons}>
        <div className="flex flex-wrap gap-2">
          <Button>{UI_KIT_COPY.primary}</Button>
          <Button variant="secondary">{UI_KIT_COPY.secondary}</Button>
          <Button variant="outline">{UI_KIT_COPY.outline}</Button>
          <Button variant="ghost">{UI_KIT_COPY.ghost}</Button>
          <Button variant="destructive">{UI_KIT_COPY.danger}</Button>
          <Button disabled>{UI_KIT_COPY.disabled}</Button>
        </div>
      </SectionCard>
      <SectionCard title={UI_KIT_COPY.status}>
        <div className="flex flex-wrap items-center gap-2">
          {UI_KIT_PILLS.map((pill) => (
            <StatusPill key={pill.label} tone={pill.tone}>
              {pill.label}
            </StatusPill>
          ))}
          <Badge>{ROLE_LABELS[RolePreset.Admin]}</Badge>
          <Badge variant="secondary">{ROLE_LABELS[RolePreset.Editor]}</Badge>
          <Badge variant="outline">{ROLE_LABELS[RolePreset.Viewer]}</Badge>
        </div>
      </SectionCard>
      <SectionCard title={UI_KIT_COPY.feedback}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
          <EmptyState
            icon={MessageSquareQuote}
            title={UI_KIT_COPY.emptyTitle}
            description={UI_KIT_COPY.emptyDescription}
            action={
              <Button>
                <Plus aria-hidden /> {UI_KIT_COPY.emptyAction}
              </Button>
            }
          />
        </div>
      </SectionCard>
    </div>
  )
}
