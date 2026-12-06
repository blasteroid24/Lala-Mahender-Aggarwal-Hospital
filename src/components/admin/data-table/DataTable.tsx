'use client'

import { Fragment, useState } from 'react'
import { useTable, type RowData } from '@tanstack/react-table'
import { ChevronRight, Search, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ALL_FILTER_VALUE, DATA_TABLE_LABELS, DEFAULT_PAGE_SIZE } from '@/constants/admin/data-table'
import { cn } from '@/lib/utils'
import type { DataTableProps } from '@/types/admin/data-table'
import { dataTableFeatures } from './features'
import { FilterSelect } from './FilterSelect'
import { Pagination } from './Pagination'

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const

/** Glass data table: search, dropdown filters, sortable columns, pagination and optional expandable rows. */
export function DataTable<TData extends RowData>({
  data,
  columns,
  getRowId,
  searchPlaceholder,
  filters = [],
  toolbarAction,
  renderExpanded,
}: DataTableProps<TData>) {
  const [initialState] = useState({ pagination: { pageIndex: 0, pageSize: DEFAULT_PAGE_SIZE } })
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    initialState,
    globalFilterFn: 'includesString',
    getRowCanExpand: () => Boolean(renderExpanded),
  })

  const { pagination, globalFilter } = table.state
  const rows = table.getRowModel().rows
  const filteredCount = table.getFilteredRowModel().rows.length
  const hasFilters = Boolean(globalFilter) || table.state.columnFilters.length > 0
  const columnCount = columns.length + (renderExpanded ? 1 : 0)

  function resetFilters() {
    table.resetGlobalFilter()
    table.resetColumnFilters()
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <InputGroup className="h-9 w-full bg-glass-1 sm:w-72">
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            value={String(globalFilter ?? '')}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </InputGroup>
        {filters.map((filter) => {
          const column = table.getColumn(filter.columnId)
          return (
            <FilterSelect
              key={filter.columnId}
              filter={filter}
              value={String(column?.getFilterValue() ?? ALL_FILTER_VALUE)}
              onChange={(value) => column?.setFilterValue(value === ALL_FILTER_VALUE ? undefined : value)}
            />
          )
        })}
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            {DATA_TABLE_LABELS.clearFilters}
          </Button>
        )}
        {toolbarAction && <div className="ml-auto">{toolbarAction}</div>}
      </div>

      <div className="glass overflow-hidden rounded-2xl">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {renderExpanded && <TableHead className="w-10" />}
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  return (
                    <TableHead
                      key={header.id}
                      className="h-11 px-4 text-xs font-semibold text-muted-foreground"
                      aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
                    >
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={columnCount} className="h-32 text-center text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <SearchX className="size-4" aria-hidden /> {DATA_TABLE_LABELS.noResults}
                  </span>
                </TableCell>
              </TableRow>
            )}
            {rows.map((row) => {
              const isExpanded = row.getIsExpanded()
              return (
                <Fragment key={row.id}>
                  <TableRow
                    data-state={isExpanded ? 'open' : undefined}
                    className="border-glass-border hover:bg-glass-3"
                  >
                    {renderExpanded && (
                      <TableCell className="w-10 pr-0 pl-3">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => row.toggleExpanded()}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? DATA_TABLE_LABELS.collapseRow : DATA_TABLE_LABELS.expandRow}
                        >
                          <ChevronRight className={cn('transition-transform', isExpanded && 'rotate-90')} aria-hidden />
                        </Button>
                      </TableCell>
                    )}
                    {row.getAllCells().map((cell) => (
                      <TableCell key={cell.id} className="px-4 py-3">
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                  {renderExpanded && isExpanded && (
                    <TableRow className="border-glass-border bg-glass-3 hover:bg-glass-3">
                      <TableCell colSpan={columnCount} className="px-4 py-4 whitespace-normal">
                        {renderExpanded(row.original)}
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <Pagination
        pageIndex={pagination.pageIndex}
        pageSize={pagination.pageSize}
        pageCount={table.getPageCount()}
        rowCount={filteredCount}
        canPrevious={table.getCanPreviousPage()}
        canNext={table.getCanNextPage()}
        onPrevious={() => table.previousPage()}
        onNext={() => table.nextPage()}
        onPageSizeChange={(size) => table.setPageSize(size)}
      />
    </div>
  )
}
