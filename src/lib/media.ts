import { MediaFilter } from '@/enums/media'
import type { MediaPreview } from '@/types/admin/content'
import type { MediaLibraryItem } from '@/types/admin/media'

/** Case-insensitive match on file name or alt text; an empty query matches everything. */
export function matchesMediaSearch(item: Pick<MediaPreview, 'name' | 'alt'>, query: string) {
  const needle = query.trim().toLowerCase()
  return !needle || item.name.toLowerCase().includes(needle) || item.alt.toLowerCase().includes(needle)
}

/** Whether a library image belongs under a filter; everything but the Bin hides deleted images. */
export function matchesMediaFilter(item: Pick<MediaLibraryItem, 'alt' | 'deletedAt' | 'usage'>, filter: MediaFilter) {
  if (filter === MediaFilter.Deleted) return item.deletedAt !== null
  if (item.deletedAt) return false
  if (filter === MediaFilter.Unused) return item.usage.length === 0
  if (filter === MediaFilter.MissingAlt) return !item.alt.trim()
  return true
}
