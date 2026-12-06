import { cn } from '@/lib/utils'
import { STATUS_TONE_CLASSES } from '@/constants/admin/ui'
import { StatusTone } from '@/enums/admin'
import type { FormMessageProps } from '@/types/admin/ui'

/** A form-level message (error, notice) announced to screen readers. */
export function FormMessage({ tone, children }: FormMessageProps) {
  return (
    <p
      role={tone === StatusTone.Danger ? 'alert' : 'status'}
      className={cn('rounded-lg px-3 py-2 text-sm ring-1', STATUS_TONE_CLASSES[tone])}
    >
      {children}
    </p>
  )
}
