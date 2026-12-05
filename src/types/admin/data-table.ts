import type { ReactNode } from 'react'
import type { ColumnDef, RowData } from '@tanstack/react-table'
import type { dataTableFeatures } from '@/components/admin/data-table/features'

export type DataTableFeatures = typeof dataTableFeatures

export type DataTableColumn<TData extends RowData> = ColumnDef<DataTableFeatures, TData, unknown>

export type DataTableFilterOption = { value: string; label: string }

/** A dropdown filter on one column (exact match). */
export type DataTableFilter = { columnId: string; allLabel: string; options: DataTableFilterOption[] }

export type DataTableProps<TData extends RowData> = {
  data: TData[]
  columns: DataTableColumn<TData>[]
  getRowId: (row: TData) => string
  searchPlaceholder: string
  filters?: DataTableFilter[]
  /** Button(s) on the right of the toolbar, e.g. "Invite user". */
  toolbarAction?: ReactNode
  /** Content of the expanded row; rows can't expand when omitted. */
  renderExpanded?: (row: TData) => ReactNode
}

export type DataTableFilterSelectProps = {
  filter: DataTableFilter
  value: string
  onChange: (value: string) => void
}

export type DataTablePaginationProps = {
  pageIndex: number
  pageSize: number
  pageCount: number
  rowCount: number
  canPrevious: boolean
  canNext: boolean
  onPrevious: () => void
  onNext: () => void
  onPageSizeChange: (size: number) => void
}

export type SortableHeaderProps = { label: string; sorted: false | 'asc' | 'desc'; onToggle: () => void }
