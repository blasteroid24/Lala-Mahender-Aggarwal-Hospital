'use client'

import { useId } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { UI_COPY } from '@/constants/admin/ui'
import { cn } from '@/lib/utils'
import type { SortableItem, SortableListProps, SortableRowProps } from '@/types/admin/ui'

/** Drag (or Space + arrow keys on the handle) to reorder. Rows render their own content and controls. */
export function SortableList<T extends SortableItem>({
  items,
  onReorder,
  renderItem,
  isDisabled = false,
}: SortableListProps<T>) {
  // A stable id keeps dnd-kit's generated aria-describedby the same on server and client
  const contextId = useId()
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return
    const from = items.findIndex((item) => item.id === active.id)
    const to = items.findIndex((item) => item.id === over.id)
    onReorder(arrayMove(items, from, to))
  }

  return (
    <DndContext id={contextId} sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy} disabled={isDisabled}>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <SortableRow key={item.id} item={item} isDisabled={isDisabled}>
              {renderItem(item)}
            </SortableRow>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

function SortableRow({ item, isDisabled, children }: SortableRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'flex items-center gap-3 rounded-xl border border-glass-border bg-glass-1 px-3 py-2.5 backdrop-blur-glass-sm',
        isDragging && 'relative z-10 shadow-glass-lg',
      )}
    >
      {!isDisabled && (
        <button
          type="button"
          className="grid size-8 shrink-0 cursor-grab place-items-center rounded-lg text-muted-foreground hover:bg-muted active:cursor-grabbing"
          aria-label={UI_COPY.sortable.dragHandle(item.label)}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="size-4" aria-hidden />
        </button>
      )}
      {children}
    </li>
  )
}
