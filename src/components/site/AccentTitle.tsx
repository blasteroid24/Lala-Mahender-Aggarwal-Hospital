import { splitAccent } from '@/lib/accent'
import type { AccentTitleProps } from '@/types/site'

/** A heading's text with its highlighted words wrapped in the accent style. */
export function AccentTitle({ title, accent, accentClassName }: AccentTitleProps) {
  const parts = splitAccent(title, accent)
  return (
    <>
      {parts.before}
      {parts.accent && <span className={accentClassName}>{parts.accent}</span>}
      {parts.after}
    </>
  )
}
