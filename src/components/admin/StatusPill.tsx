import { STATUS_TONE_CLASSES } from '@/constants/admin/ui'
import { cn } from '@/lib/utils'
import type { StatusPillProps } from '@/types/admin/ui'

/** Small rounded status label with a dot — Active, Invited, Hidden … */
export function StatusPill({ tone, children }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
        STATUS_TONE_CLASSES[tone],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  )
}
