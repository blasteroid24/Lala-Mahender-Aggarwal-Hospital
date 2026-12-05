import { Skeleton } from '@/components/ui/skeleton'
import { ADMIN_SHELL_LABELS } from '@/constants/admin/shell'

/** Placeholder while a screen checks the session and loads its rows — the shell around it stays in place. */
export function PanelSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <span className="sr-only">{ADMIN_SHELL_LABELS.loading}</span>
      <Skeleton className="h-24 rounded-2xl" />
      <Skeleton className="h-72 rounded-2xl" />
    </div>
  )
}
