import type { HeroStatTileProps } from '@/types/admin/overview'

/** A small stat inside the overview's main card. */
export function HeroStatTile({ label, value, hint, icon: Icon }: HeroStatTileProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-glass-1 p-4 ring-1 ring-glass-border">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-glass-3 text-muted-foreground ring-1 ring-glass-border">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-heading text-2xl leading-tight font-bold tabular-nums">{value}</p>
        <p className="truncate text-xs text-muted-foreground">{hint}</p>
      </div>
    </div>
  )
}
