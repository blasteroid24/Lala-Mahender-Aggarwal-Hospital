import { EDIT_ATTR, EDIT_TARGET_LABELS } from '@/constants/edit-targets'
import type { EditRegionProps } from '@/types/edit'

/**
 * Marks a part of the page as clickable in the visual editor's preview. On the public site (`marks` absent) it
 * renders its children only — no wrapper, no attributes. In the preview the wrapper is `display: contents`, so it
 * changes no layout; the overlay outlines its children.
 */
export function EditRegion({ marks, target, children }: EditRegionProps) {
  const mark = marks?.[target]
  if (!mark) return children
  return (
    <div
      className="contents"
      {...{
        [EDIT_ATTR.target]: target,
        [EDIT_ATTR.label]: EDIT_TARGET_LABELS[target],
        ...(mark.canEdit ? {} : { [EDIT_ATTR.readOnly]: '' }),
      }}
    >
      {children}
    </div>
  )
}
