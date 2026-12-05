'use client'

import { useState, useTransition } from 'react'
import { AlertTriangle, ListChecks, Loader2, Send, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { StatusPill } from '@/components/admin/StatusPill'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { CONTENT_SAVED_EVENT, VISUAL_EDITOR_COPY as COPY } from '@/constants/admin/visual-editor'
import { ActionStatus, StatusTone } from '@/enums/admin'
import { DraftOp } from '@/enums/content'
import { useAdminAction } from '@/hooks/use-admin-action'
import { formatDateTime } from '@/lib/admin-format'
import { discardAllDrafts, discardDraft, publishDrafts } from '@/server/actions/drafts'
import type { DraftEntry, PublishResult } from '@/types/admin/drafts'

type ChangesSheetProps = { drafts: DraftEntry[]; onShow: (entry: DraftEntry) => void }

/** "N unpublished changes" in the editor's top bar: the shared change list, discard, and Publish. */
export function ChangesSheet({ drafts, onShow }: ChangesSheetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDiscardAllOpen, setIsDiscardAllOpen] = useState(false)
  const { run, isPending } = useAdminAction()
  const mine = drafts.filter((entry) => entry.canEdit)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button variant="outline" className="rounded-full" />}>
        <ListChecks aria-hidden /> {COPY.changes(drafts.length)}
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{COPY.changesTitle}</SheetTitle>
          <SheetDescription>{COPY.changesHint}</SheetDescription>
        </SheetHeader>
        {drafts.length === 0 ? (
          <p className="px-4 text-sm text-muted-foreground">{COPY.noChanges}</p>
        ) : (
          <ul className="admin-stagger flex flex-col gap-2 px-4">
            {drafts.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-glass-border bg-glass-1 p-3">
                <p className="text-sm font-medium break-words">{entry.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {COPY.byAt(entry.byName, formatDateTime(entry.at))}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {entry.isNew && <StatusPill tone={StatusTone.Info}>{COPY.newItem}</StatusPill>}
                  {entry.op === DraftOp.Delete && <StatusPill tone={StatusTone.Danger}>{COPY.deleted}</StatusPill>}
                  {entry.conflict && <StatusPill tone={StatusTone.Warning}>{COPY.conflict}</StatusPill>}
                  {!entry.canEdit && <StatusPill tone={StatusTone.Neutral}>{COPY.notYours}</StatusPill>}
                </div>
                <div className="mt-2 flex justify-end gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setIsOpen(false)
                      onShow(entry)
                    }}
                  >
                    {COPY.showMe}
                  </Button>
                  {entry.canEdit && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-muted-foreground hover:text-destructive"
                      disabled={isPending}
                      onClick={() => run(discardDraft, { id: entry.id })}
                    >
                      <Trash2 aria-hidden /> {COPY.discard}
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {mine.length > 0 && (
          <SheetFooter className="flex-row justify-between gap-2">
            <Button variant="ghost" disabled={isPending} onClick={() => setIsDiscardAllOpen(true)}>
              {COPY.discardAll}
            </Button>
            <PublishButton count={mine.length} onPublished={() => setIsOpen(false)} />
          </SheetFooter>
        )}
        <ConfirmDialog
          open={isDiscardAllOpen}
          onOpenChange={setIsDiscardAllOpen}
          title={COPY.discardAllConfirm.title}
          description={COPY.discardAllConfirm.description}
          confirmLabel={COPY.discardAllConfirm.confirm}
          onConfirm={() => run(discardAllDrafts, undefined)}
        />
      </SheetContent>
    </Sheet>
  )
}

/** Publish, with a confirmation and — when someone else changed an item since its draft — a conflict step. */
export function PublishButton({ count, onPublished }: { count: number; onPublished?: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [conflicts, setConflicts] = useState<PublishResult['conflicts']>([])
  const [isPending, startTransition] = useTransition()

  function publish(force: string[] = []) {
    startTransition(async () => {
      try {
        const result = await publishDrafts({ force })
        if (result.status === ActionStatus.Success) {
          toast.success(result.message)
          window.dispatchEvent(new Event(CONTENT_SAVED_EVENT))
          setIsOpen(false)
          setConflicts([])
          onPublished?.()
        } else if (result.conflicts.length) {
          setConflicts(result.conflicts)
        } else {
          toast.error(result.message)
        }
      } catch {
        toast.error(ACTION_MESSAGES.failed)
      }
    })
  }

  const hasConflicts = conflicts.length > 0
  return (
    <>
      <Button className="rounded-full" disabled={count === 0} onClick={() => setIsOpen(true)}>
        <Send aria-hidden /> {COPY.publish}
      </Button>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open)
          if (!open) setConflicts([])
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{hasConflicts ? COPY.conflictsTitle : COPY.publishTitle}</DialogTitle>
            <DialogDescription>
              {hasConflicts ? COPY.conflictsDescription : COPY.publishDescription(count)}
            </DialogDescription>
          </DialogHeader>
          {hasConflicts && (
            <ul className="flex flex-col gap-1.5 text-sm">
              {conflicts.map((entry) => (
                <li key={entry.id} className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
                  <span>
                    {entry.label}
                    <span className="block text-xs text-muted-foreground">
                      {COPY.byAt(entry.byName, formatDateTime(entry.at))}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              {COPY.cancel}
            </Button>
            <Button
              disabled={isPending}
              aria-busy={isPending}
              onClick={() => publish(hasConflicts ? conflicts.map((entry) => entry.id) : [])}
            >
              {isPending && <Loader2 className="animate-spin" aria-hidden />}
              {isPending ? COPY.publishing : hasConflicts ? COPY.publishAnyway : COPY.publish}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
