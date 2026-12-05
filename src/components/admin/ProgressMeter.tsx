import { cn } from '@/lib/utils'
import type { ProgressMeterProps } from '@/types/admin/ui'

const PERCENT_MAX = 100

/** A labelled bar: solid fill for what's done, thin stripes for what's left. */
export function ProgressMeter({ label, valueLabel, percent, tone = 'primary' }: ProgressMeterProps) {
  const value = Math.min(PERCENT_MAX, Math.max(0, percent))
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className={tone === 'light' ? 'text-white/75' : 'text-muted-foreground'}>{label}</span>
        <span className="font-medium tabular-nums">{valueLabel}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={PERCENT_MAX}
        aria-valuenow={value}
        aria-valuetext={valueLabel}
        // On a filled (accent) card the stripes are white, whatever the theme
        className={cn(
          'track-striped flex h-2 overflow-hidden rounded-full',
          tone === 'light' && '[--track:rgb(255_255_255/0.28)]',
        )}
      >
        <span
          className={cn('h-full rounded-full', tone === 'light' ? 'bg-white' : 'bg-primary')}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
