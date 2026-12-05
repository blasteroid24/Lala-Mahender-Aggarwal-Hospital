import { cn } from '@/lib/utils'

type DockLabelProps = { label: string; shortLabel: string; hint: string; hintClassName?: string }

/** A tile's text: the short label alone on phones; the full label and its hint from `sm`. */
export function DockLabel({ label, shortLabel, hint, hintClassName }: DockLabelProps) {
  return (
    <span className="min-w-0">
      <span className="block text-[0.7rem] leading-tight font-semibold sm:hidden">{shortLabel}</span>
      <span className="hidden font-semibold sm:block">{label}</span>
      <span className={cn('hidden max-w-44 truncate text-xs sm:block', hintClassName ?? 'text-muted-foreground')}>
        {hint}
      </span>
    </span>
  )
}
