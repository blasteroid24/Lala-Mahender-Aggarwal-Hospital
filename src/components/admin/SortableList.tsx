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
import type { SortableItem, SortableListProps } from '@/types/admin/ui'

/** Drag (or Space + arrow keys) to reorder. Stage 5 uses it for slides, specialities, FAQs … */
export function SortableList({ items, onReorder }: SortableListProps) {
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
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <SortableRow key={item.id} item={item} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

function SortableRow({ item }: { item: SortableItem }) {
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
      <button
        type="button"
        className="grid size-8 cursor-grab place-items-center rounded-lg text-muted-foreground hover:bg-muted active:cursor-grabbing"
        aria-label={UI_COPY.sortable.dragHandle(item.label)}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-4" aria-hidden />
      </button>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{item.label}</p>
        {item.description && <p className="truncate text-xs text-muted-foreground">{item.description}</p>}
      </div>
    </li>
  )
}
