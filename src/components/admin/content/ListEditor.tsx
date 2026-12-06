'use client'

import { useCallback, useMemo, useState } from 'react'
import { ListPlus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { useContentActions } from '@/components/admin/content/ContentActions'
import { EmptyState } from '@/components/admin/EmptyState'
import { SortableList } from '@/components/admin/SortableList'
import { StatusPill } from '@/components/admin/StatusPill'
import { LIST_LABELS } from '@/constants/admin/content'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { StatusTone } from '@/enums/admin'
import { useAdminAction } from '@/hooks/use-admin-action'
import type { ListEntity, ListItem } from '@/types/admin/content'
import type { ListEditorProps } from '@/types/admin/editor'
import { HistoryButton } from './HistoryButton'
import { ItemEditorDialog } from './ItemEditorDialog'
import { ListRow } from './ListRow'

/** Editing state: which item the dialog shows ("new" while adding). */
const NEW_ITEM = 'new'

/**
 * A content list as the editor sees it: drag to reorder, switch to show/hide, dialog to add/edit, history and
 * delete. Every change is saved straight away and refreshes the website.
 */
export function ListEditor<E extends ListEntity>({
  entity,
  title,
  description,
  items,
  canEdit,
  schema,
  newValues,
  summarize,
  fields,
  isWide,
  footer,
}: ListEditorProps<E>) {
  const [editing, setEditing] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<ListItem<E> | null>(null)
  // The order shown while a reorder is being saved; cleared when the server's list arrives
  const [pendingOrder, setPendingOrder] = useState<string[] | null>(null)
  const { run, isPending } = useAdminAction()
  const { deleteListItem, reorderList, setListItemActive } = useContentActions()
  const labels = LIST_LABELS[entity]

  const visibleCount = items.filter((item) => item.isActive).length
  const editingItem = editing && editing !== NEW_ITEM ? (items.find((item) => item.id === editing) ?? null) : null

  // Each row's summary, handlers and history button are built once per list change, so the memoised ListRow
  // skips re-rendering when only the dialogs' state changes
  const rows = useMemo(() => {
    const ordered = pendingOrder ? pendingOrder.flatMap((id) => items.filter((item) => item.id === id)) : items
    return ordered.map((item) => {
      const summary = summarize(item.values)
      return {
        ...item,
        label: summary.title,
        summary,
        draft: item.draft ?? null,
        onToggle: (isActive: boolean) => run(setListItemActive, { entity, id: item.id, isActive }),
        onEdit: () => setEditing(item.id),
        onDelete: () => setToDelete(item),
        history: <HistoryButton entity={entity} entityId={item.id} name={summary.title} canRestore={canEdit} />,
      }
    })
  }, [pendingOrder, items, summarize, run, entity, canEdit, setListItemActive])

  const reorder = useCallback(
    (next: typeof rows) => {
      const ids = next.map((row) => row.id)
      setPendingOrder(ids)
      run(
        reorderList,
        { entity, ids },
        () => setPendingOrder(null),
        () => setPendingOrder(null),
      )
    },
    [run, entity, reorderList],
  )

  const renderRow = useCallback(
    (row: (typeof rows)[number]) => (
      <ListRow
        summary={row.summary}
        isActive={row.isActive}
        draft={row.draft}
        canEdit={canEdit}
        isPending={isPending}
        onToggle={row.onToggle}
        onEdit={row.onEdit}
        onDelete={row.onDelete}
        history={row.history}
      />
    ),
    [canEdit, isPending],
  )

  return (
    <section
      className="glass glass-hero flex flex-col gap-5 rounded-[1.75rem] p-5 md:p-6"
      aria-labelledby={`${entity}-title`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`${entity}-title`} className="font-heading text-lg font-bold">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <StatusPill tone={StatusTone.Info}>{EDITOR_COPY.count(visibleCount, items.length)}</StatusPill>
          )}
          {canEdit && (
            <Button className="rounded-full" onClick={() => setEditing(NEW_ITEM)}>
              <Plus aria-hidden /> {EDITOR_COPY.addTitle(labels.one)}
            </Button>
          )}
        </div>
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={ListPlus}
          title={EDITOR_COPY.empty(labels.many).title}
          description={EDITOR_COPY.empty(labels.many).description}
        />
      ) : (
        <>
          {canEdit && items.length > 1 && <p className="text-xs text-muted-foreground">{EDITOR_COPY.dragHint}</p>}
          <SortableList items={rows} onReorder={reorder} isDisabled={!canEdit || isPending} renderItem={renderRow} />
        </>
      )}
      {footer}

      {editing && (
        <ItemEditorDialog
          key={editing}
          entity={entity}
          item={editingItem}
          newValues={newValues}
          schema={schema}
          canEdit={canEdit}
          name={editingItem ? summarize(editingItem.values).title : labels.one}
          open
          onOpenChange={(open) => !open && setEditing(null)}
          fields={fields}
          isWide={isWide}
        />
      )}
      <ConfirmDialog
        open={toDelete !== null}
        onOpenChange={(open) => !open && setToDelete(null)}
        title={EDITOR_COPY.deleteConfirm.title(toDelete ? summarize(toDelete.values).title : '')}
        description={EDITOR_COPY.deleteConfirm.description}
        confirmLabel={EDITOR_COPY.deleteConfirm.confirm}
        onConfirm={() => toDelete && run(deleteListItem, { entity, id: toDelete.id })}
      />
    </section>
  )
}
