import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { DATA_TABLE_LABELS } from '@/constants/admin/data-table'
import type { SortableHeaderProps } from '@/types/admin/data-table'

const SORT_ICONS = { asc: ArrowUp, desc: ArrowDown } as const

/** Column header that sorts on click/Enter. */
export function SortableHeader({ label, sorted, onToggle }: SortableHeaderProps) {
  const Icon = sorted ? SORT_ICONS[sorted] : ArrowUpDown
  return (
    <button
      type="button"
      onClick={onToggle}
      className="-ml-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 hover:bg-muted hover:text-foreground"
      aria-label={DATA_TABLE_LABELS.sortBy(label)}
    >
      {label}
      <Icon className="size-3.5 opacity-70" aria-hidden />
    </button>
  )
}
