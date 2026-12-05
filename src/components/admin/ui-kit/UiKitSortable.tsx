'use client'

import { useState } from 'react'
import { SortableList } from '@/components/admin/SortableList'
import { UI_KIT_SORTABLE_ITEMS } from '@/constants/admin/ui-kit'

export function UiKitSortable() {
  const [items, setItems] = useState(UI_KIT_SORTABLE_ITEMS)
  return (
    <SortableList
      items={items}
      onReorder={setItems}
      renderItem={(item) => (
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{item.label}</p>
          <p className="truncate text-xs text-muted-foreground">{item.description}</p>
        </div>
      )}
    />
  )
}
