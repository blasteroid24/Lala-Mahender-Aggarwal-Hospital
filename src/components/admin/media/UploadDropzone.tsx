'use client'

import { useEffect, useId, useRef, useState, type DragEvent } from 'react'
import { ImageUp, Loader2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormField } from '@/components/admin/FormField'
import { MEDIA_COPY, MEDIA_MESSAGES } from '@/constants/admin/media'
import { LIST_FIELD_COPY } from '@/constants/admin/editor'
import { MEDIA_ACCEPTED_TYPES, MEDIA_MAX_BYTES } from '@/constants/media'
import { useMediaUpload } from '@/hooks/use-media-upload'
import { cn } from '@/lib/utils'
import type { UploadDropzoneProps } from '@/types/admin/fields'

type QueuedFile = { id: string; file: File; previewUrl: string; alt: string }

const isAccepted = (file: File) => (MEDIA_ACCEPTED_TYPES as readonly string[]).includes(file.type)

/** Choose or drop images, give each one alt text (required, D-011), then upload. */
export function UploadDropzone({ module, replaceId, isSingle = false, onUploaded }: UploadDropzoneProps) {
  const inputId = useId()
  const [queue, setQueue] = useState<QueuedFile[]>([])
  const [problem, setProblem] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const { upload, isUploading } = useMediaUpload(module)

  const queueRef = useRef(queue)
  useEffect(() => {
    queueRef.current = queue
  }, [queue])
  // Free the preview URLs of whatever is still queued when the dialog closes. Next also runs this when it hides the
  // screen (<Activity>) and keeps the queue, so coming back makes fresh previews from the kept files.
  useEffect(() => {
    if (queueRef.current.length) {
      setQueue((current) => current.map((item) => ({ ...item, previewUrl: URL.createObjectURL(item.file) })))
    }
    return () => queueRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl))
  }, [])

  function removeFromQueue(id: string) {
    setQueue((current) =>
      current.filter((item) => {
        if (item.id === id) URL.revokeObjectURL(item.previewUrl)
        return item.id !== id
      }),
    )
  }

  function addFiles(files: FileList | null) {
    if (!files) return
    const chosen = Array.from(files).slice(0, isSingle ? 1 : undefined)
    const wrongType = chosen.find((file) => !isAccepted(file))
    const tooBig = chosen.find((file) => file.size > MEDIA_MAX_BYTES)
    setProblem(wrongType ? MEDIA_MESSAGES.wrongType : tooBig ? MEDIA_MESSAGES.tooBig : null)
    const accepted = chosen
      .filter((file) => isAccepted(file) && file.size <= MEDIA_MAX_BYTES)
      .map((file) => ({ id: crypto.randomUUID(), file, previewUrl: URL.createObjectURL(file), alt: '' }))
    if (isSingle) queue.forEach((item) => URL.revokeObjectURL(item.previewUrl))
    setQueue((current) => (isSingle ? accepted : [...current, ...accepted]))
  }

  function onDrop(event: DragEvent) {
    event.preventDefault()
    setIsDragging(false)
    addFiles(event.dataTransfer.files)
  }

  async function uploadAll() {
    for (const item of queue) {
      const media = await upload(item.file, item.alt, replaceId)
      if (!media) return
      removeFromQueue(item.id)
      onUploaded(media)
    }
  }

  // Replacing keeps the image's alt text, so only new images need it
  const needsAlt = !replaceId
  const isReady = queue.length > 0 && (!needsAlt || queue.every((item) => item.alt.trim()))

  return (
    <div className="flex flex-col gap-4">
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-input bg-glass-3 px-6 py-10 text-center transition-colors hover:border-primary/60',
          isDragging && 'border-primary bg-primary/8',
        )}
      >
        <ImageUp className="size-7 text-muted-foreground" aria-hidden />
        <span className="text-sm font-medium">{MEDIA_COPY.dropHere}</span>
        <span className="text-xs text-muted-foreground">{MEDIA_COPY.dropHint}</span>
        <input
          id={inputId}
          type="file"
          accept={MEDIA_ACCEPTED_TYPES.join(',')}
          multiple={!isSingle}
          className="sr-only"
          onChange={(event) => {
            addFiles(event.target.files)
            event.target.value = ''
          }}
        />
      </label>
      {problem && <p className="text-sm text-destructive">{problem}</p>}

      {queue.length > 0 && (
        <ul className="flex flex-col gap-3">
          {queue.map((item) => (
            <li key={item.id} className="flex gap-3 rounded-xl border border-glass-border bg-glass-1 p-3">
              <img src={item.previewUrl} alt="" className="size-20 shrink-0 rounded-lg object-cover" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="truncate text-sm font-medium">{item.file.name}</p>
                {needsAlt && (
                  <FormField label={MEDIA_COPY.altLabel} htmlFor={`${inputId}-${item.id}`} hint={MEDIA_COPY.altHint}>
                    <Input
                      id={`${inputId}-${item.id}`}
                      placeholder={MEDIA_COPY.altPlaceholder}
                      value={item.alt}
                      onChange={(event) =>
                        setQueue((current) =>
                          current.map((queued) =>
                            queued.id === item.id ? { ...queued, alt: event.target.value } : queued,
                          ),
                        )
                      }
                    />
                  </FormField>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={LIST_FIELD_COPY.remove(item.file.name)}
                onClick={() => removeFromQueue(item.id)}
              >
                <X aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      )}

      {queue.length > 0 && (
        <Button type="button" className="self-end" disabled={!isReady || isUploading} onClick={uploadAll}>
          {isUploading && <Loader2 className="animate-spin" aria-hidden />}
          {replaceId ? MEDIA_COPY.replace : MEDIA_COPY.uploadSubmit}
        </Button>
      )}
    </div>
  )
}
