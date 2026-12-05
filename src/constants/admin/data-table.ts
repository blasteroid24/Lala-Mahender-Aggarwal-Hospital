export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const
export const DEFAULT_PAGE_SIZE = PAGE_SIZE_OPTIONS[0]

export const DATA_TABLE_LABELS = {
  rowsPerPage: 'Rows per page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  noResults: 'No results match your filters.',
  clearFilters: 'Clear filters',
  expandRow: 'Show details',
  collapseRow: 'Hide details',
  rowActions: 'Row actions',
  sortBy: (column: string) => `Sort by ${column}`,
  pageOf: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
  showing: (from: number, to: number, total: number) => `${from}–${to} of ${total}`,
} as const

/** Value of the "All …" option in a filter dropdown (no filter). */
export const ALL_FILTER_VALUE = 'all'
