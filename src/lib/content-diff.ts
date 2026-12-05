import { RichTextNode } from '@/enums/rich-text'
import { richTextDocSchema } from '@/schemas/rich-text'
import { richTextToPlain } from '@/lib/rich-text'
import type { FieldChange } from '@/types/admin/history'

const PATH_SEPARATOR = '.'
const LIST_SEPARATOR = ', '

const isRichText = (value: object) => 'type' in value && value.type === RichTextNode.Doc

/** Flattens a saved snapshot to `path → text`, e.g. `{ ctas: [{ label: 'Call' }] }` → `{ 'ctas.0.label': 'Call' }`.
 *  Rich text becomes its plain text and lists of plain values become one line. */
export function flattenSnapshot(value: unknown, prefix = ''): Record<string, string> {
  if (value === null || value === undefined) return { [prefix]: '' }
  if (typeof value !== 'object') return { [prefix]: String(value) }
  if (isRichText(value)) {
    const doc = richTextDocSchema.safeParse(value)
    return { [prefix]: doc.success ? richTextToPlain(doc.data) : '' }
  }
  if (Array.isArray(value) && value.every((item) => typeof item !== 'object' || item === null)) {
    return { [prefix]: value.join(LIST_SEPARATOR) }
  }
  return Object.assign(
    {},
    ...Object.entries(value).map(([key, child]) =>
      flattenSnapshot(child, prefix ? `${prefix}${PATH_SEPARATOR}${key}` : key),
    ),
  )
}

/** Fields that differ between two snapshots, in the order they appear in `before` then `after`. */
export function diffSnapshots(before: unknown, after: unknown): FieldChange[] {
  const a = flattenSnapshot(before)
  const b = flattenSnapshot(after)
  const paths = [...new Set([...Object.keys(a), ...Object.keys(b)])]
  return paths
    .filter((path) => (a[path] ?? '') !== (b[path] ?? ''))
    .map((path) => ({ path: path.split(PATH_SEPARATOR), before: a[path] ?? '', after: b[path] ?? '' }))
}
