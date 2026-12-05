'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArchiveRestore, Loader2, Trash2 } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { MEDIA_COPY, MEDIA_FORM_IDS } from '@/constants/admin/media'
import { AdminModule } from '@/enums/admin'
import { useAdminAction } from '@/hooks/use-admin-action'
import { formatDateTime } from '@/lib/admin-format'
import { deleteMedia, restoreMedia, updateMediaAlt } from '@/server/actions/media'
import type { MediaDetailSheetProps, MediaDetailsProps } from '@/types/admin/media'
import { UploadDropzone } from './UploadDropzone'

/** One image: preview, alt text, where it's used, replace / delete / restore. */
export function MediaDetailSheet({ item, canEdit, onOpenChange }: MediaDetailSheetProps) {
  return (
    <Sheet open={item !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {/* Keyed so the alt text field starts from each image's own value */}
        {item && <MediaDetails key={item.id} item={item} canEdit={canEdit} onOpenChange={onOpenChange} />}
      </SheetContent>
    </Sheet>
  )
}

function MediaDetails({ item, canEdit, onOpenChange }: MediaDetailsProps) {
  const [alt, setAlt] = useState(item.alt)
  const [isConfirmOpen, setConfirmOpen] = useState(false)
  const { run, isPending } = useAdminAction()
  const isDeleted = item.deletedAt !== null
  const isUsed = item.usage.length > 0

  return (
    <>
      <SheetHeader>
        <SheetTitle className="break-all">{item.name}</SheetTitle>
        <SheetDescription>
          {MEDIA_COPY.size(item.width, item.height)} · {MEDIA_COPY.megabytes(item.bytes)}
        </SheetDescription>
      </SheetHeader>
      <div className="flex flex-col gap-5 px-4 pb-6">
        <img
          src={item.fullSrc}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="max-h-80 w-full rounded-xl bg-glass-1 object-contain"
        />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">{MEDIA_COPY.uploadedOn}</dt>
          <dd>{formatDateTime(item.createdAt)}</dd>
          {item.deletedAt && (
            <>
              <dt className="text-muted-foreground">{MEDIA_COPY.deletedOn}</dt>
              <dd>{formatDateTime(item.deletedAt)}</dd>
            </>
          )}
        </dl>

        <form
          className="flex flex-col gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            run(updateMediaAlt, { id: item.id, alt })
          }}
        >
          <Field>
            <FieldLabel htmlFor={MEDIA_FORM_IDS.detailAlt}>{MEDIA_COPY.altLabel}</FieldLabel>
            <Input
              id={MEDIA_FORM_IDS.detailAlt}
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
              placeholder={MEDIA_COPY.altPlaceholder}
              disabled={!canEdit || isDeleted}
            />
            <FieldDescription>{MEDIA_COPY.altHint}</FieldDescription>
          </Field>
          {canEdit && !isDeleted && (
            <Button type="submit" size="sm" className="self-end" disabled={isPending || alt.trim() === item.alt}>
              {isPending && <Loader2 className="animate-spin" aria-hidden />}
              {MEDIA_COPY.saveAlt}
            </Button>
          )}
        </form>

        <section aria-labelledby="media-used-in" className="flex flex-col gap-2">
          <h3 id="media-used-in" className="text-sm font-semibold">
            {MEDIA_COPY.usedIn}
          </h3>
          {isUsed ? (
            <ul className="flex flex-col gap-1 text-sm">
              {item.usage.map((use) => (
                <li key={`${use.href}-${use.label}`}>
                  <Link href={use.href} className="text-primary underline-offset-4 hover:underline">
                    {use.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{MEDIA_COPY.notUsed}</p>
          )}
        </section>

        {canEdit && !isDeleted && (
          <section aria-labelledby="media-replace" className="flex flex-col gap-2">
            <h3 id="media-replace" className="text-sm font-semibold">
              {MEDIA_COPY.replace}
            </h3>
            <p className="text-sm text-muted-foreground">{MEDIA_COPY.replaceHint}</p>
            <UploadDropzone module={AdminModule.Media} replaceId={item.id} isSingle onUploaded={() => undefined} />
          </section>
        )}

        {canEdit && (
          <div className="flex items-center justify-end gap-3 border-t border-glass-border pt-4">
            {isUsed && !isDeleted && <p className="mr-auto text-xs text-muted-foreground">{MEDIA_COPY.inUseNote}</p>}
            {isDeleted ? (
              <Button type="button" disabled={isPending} onClick={() => run(restoreMedia, { id: item.id })}>
                <ArchiveRestore aria-hidden /> {MEDIA_COPY.restore}
              </Button>
            ) : (
              <Button
                type="button"
                variant="destructive"
                disabled={isPending || isUsed}
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 aria-hidden /> {MEDIA_COPY.delete}
              </Button>
            )}
          </div>
        )}
      </div>
      <ConfirmDialog
        open={isConfirmOpen}
        onOpenChange={setConfirmOpen}
        title={MEDIA_COPY.deleteConfirm.title}
        description={MEDIA_COPY.deleteConfirm.description}
        confirmLabel={MEDIA_COPY.deleteConfirm.confirm}
        isDestructive
        onConfirm={() => {
          setConfirmOpen(false)
          run(deleteMedia, { id: item.id }, () => onOpenChange(false))
        }}
      />
    </>
  )
}
