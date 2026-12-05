'use client'

import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { useContentActions } from './ContentActions'
import { FormIdsProvider } from '@/components/admin/fields/FormIds'
import { LIST_LABELS } from '@/constants/admin/content'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { useAdminAction } from '@/hooks/use-admin-action'
import { useContentForm } from '@/hooks/use-content-form'
import { useUnsavedChangesWarning } from '@/hooks/use-unsaved-changes'
import { cn } from '@/lib/utils'
import type { ItemEditorDialogProps } from '@/types/admin/editor'
import { HistoryButton } from './HistoryButton'

/** Add / edit one list item in a dialog. Closing with unsaved edits asks first. */
export function ItemEditorDialog({
  entity,
  item,
  newValues,
  schema,
  canEdit,
  name,
  open,
  onOpenChange,
  fields,
  isWide = false,
}: ItemEditorDialogProps) {
  const form = useContentForm(schema, item?.values ?? newValues)
  const { isDirty } = form.formState
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)
  const { run, isPending } = useAdminAction()
  const { saveListItem } = useContentActions()
  const formId = `${entity}-${item?.id ?? 'new'}-form`
  const kind = LIST_LABELS[entity].one
  useUnsavedChangesWarning(open && isDirty)

  function requestClose(next: boolean) {
    if (!next && isDirty && canEdit) {
      setIsDiscardOpen(true)
      return
    }
    onOpenChange(next)
  }

  const onSubmit = form.handleSubmit((values) =>
    run(saveListItem, { entity, id: item?.id ?? null, values }, () => onOpenChange(false)),
  )

  return (
    <Dialog open={open} onOpenChange={requestClose}>
      <DialogContent className={cn('max-h-[90svh] overflow-y-auto', isWide ? 'sm:max-w-2xl' : 'sm:max-w-lg')}>
        <DialogHeader>
          <DialogTitle>{item ? EDITOR_COPY.editTitle(kind) : EDITOR_COPY.addTitle(kind)}</DialogTitle>
          <DialogDescription>{canEdit ? EDITOR_COPY.draftDialogDescription : EDITOR_COPY.readOnly}</DialogDescription>
        </DialogHeader>
        <FormProvider {...form}>
          <FormIdsProvider prefix={formId}>
            <form id={formId} onSubmit={onSubmit} noValidate>
              <fieldset disabled={!canEdit} className="flex flex-col gap-4">
                {fields}
              </fieldset>
            </form>
          </FormIdsProvider>
        </FormProvider>
        <DialogFooter className="sm:justify-between">
          <div>
            {item && (
              <HistoryButton
                entity={entity}
                entityId={item.id}
                name={name}
                isWide
                canRestore={canEdit}
                onRestored={() => onOpenChange(false)}
              />
            )}
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => requestClose(false)}>
              {EDITOR_COPY.cancel}
            </Button>
            {canEdit && (
              <Button type="submit" form={formId} disabled={isPending} aria-busy={isPending}>
                {isPending && <Loader2 className="animate-spin" aria-hidden />}
                {isPending ? EDITOR_COPY.saving : EDITOR_COPY.saveDraft}
              </Button>
            )}
          </div>
        </DialogFooter>
        <ConfirmDialog
          open={isDiscardOpen}
          onOpenChange={setIsDiscardOpen}
          title={EDITOR_COPY.discard.title}
          description={EDITOR_COPY.discard.description}
          confirmLabel={EDITOR_COPY.discard.confirm}
          onConfirm={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
