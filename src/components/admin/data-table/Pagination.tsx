'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DATA_TABLE_LABELS, PAGE_SIZE_OPTIONS } from '@/constants/admin/data-table'
import type { DataTablePaginationProps } from '@/types/admin/data-table'

const PAGE_SIZE_ITEMS = PAGE_SIZE_OPTIONS.map((size) => ({ value: size, label: String(size) }))

/** Rows-per-page, "1–10 of 14", previous/next. */
export function Pagination({
  pageIndex,
  pageSize,
  pageCount,
  rowCount,
  canPrevious,
  canNext,
  onPrevious,
  onNext,
  onPageSizeChange,
}: DataTablePaginationProps) {
  const from = rowCount === 0 ? 0 : pageIndex * pageSize + 1
  const to = Math.min(rowCount, (pageIndex + 1) * pageSize)
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
      <label className="flex items-center gap-2">
        <span>{DATA_TABLE_LABELS.rowsPerPage}</span>
        <Select items={PAGE_SIZE_ITEMS} value={pageSize} onValueChange={(size) => size && onPageSizeChange(size)}>
          <SelectTrigger size="sm" className="bg-glass-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_SIZE_ITEMS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </label>
      <div className="flex items-center gap-3">
        <span className="tabular-nums" aria-live="polite">
          {DATA_TABLE_LABELS.showing(from, to, rowCount)}
        </span>
        <span className="sr-only">{DATA_TABLE_LABELS.pageOf(pageIndex + 1, Math.max(pageCount, 1))}</span>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={onPrevious}
            disabled={!canPrevious}
            aria-label={DATA_TABLE_LABELS.previousPage}
          >
            <ChevronLeft aria-hidden />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={onNext}
            disabled={!canNext}
            aria-label={DATA_TABLE_LABELS.nextPage}
          >
            <ChevronRight aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  )
}
