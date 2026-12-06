'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ALL_FILTER_VALUE } from '@/constants/admin/data-table'
import type { DataTableFilterSelectProps } from '@/types/admin/data-table'

/** One dropdown filter in the table toolbar; "All …" clears it. */
export function FilterSelect({ filter, value, onChange }: DataTableFilterSelectProps) {
  const items = [{ value: ALL_FILTER_VALUE, label: filter.allLabel }, ...filter.options]
  return (
    <Select items={items} value={value} onValueChange={(next) => onChange(next ?? ALL_FILTER_VALUE)}>
      <SelectTrigger className="h-9 min-w-36 bg-glass-1" aria-label={filter.allLabel}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
