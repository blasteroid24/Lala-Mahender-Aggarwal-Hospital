'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import { Check, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EDITOR_COPY, IMAGE_FIELD_COPY } from '@/constants/admin/editor'
import { MEDIA_COPY, MEDIA_FORM_IDS } from '@/constants/admin/media'
import { PickerTab } from '@/enums/media'
import { matchesMediaSearch } from '@/lib/media'
import { cn } from '@/lib/utils'
import { getPickerMedia } from '@/server/actions/media'
import type { MediaPreview } from '@/types/admin/content'
import type { ImagePickerDialogProps } from '@/types/admin/fields'
import { UploadDropzone } from './UploadDropzone'

const SKELETON_COUNT = 8

/** Pick an image from the media library or upload a new one — used by every section with images. */
export function ImagePickerDialog({ open, onOpenChange, module, onPick }: ImagePickerDialogProps) {
  const [items, setItems] = useState<MediaPreview[] | null>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<MediaPreview | null>(null)
  const [tab, setTab] = useState(PickerTab.Library)
  const [, startTransition] = useTransition()

  useEffect(() => {
    if (!open) return
    startTransition(async () => setItems((await getPickerMedia(module)).items))
  }, [open, module])

  function choose(media: MediaPreview) {
    onPick(media)
    onOpenChange(false)
  }

  const visible = useMemo(() => (items ?? []).filter((item) => matchesMediaSearch(item, query)), [items, query])

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) {
          setSelected(null)
          setQuery('')
          setTab(PickerTab.Library)
        }
      }}
    >
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{IMAGE_FIELD_COPY.dialogTitle}</DialogTitle>
          <DialogDescription>{IMAGE_FIELD_COPY.dialogDescription}</DialogDescription>
        </DialogHeader>
        <Tabs value={tab} onValueChange={(value) => setTab(value as PickerTab)}>
          <TabsList>
            <TabsTrigger value={PickerTab.Library}>{IMAGE_FIELD_COPY.libraryTab}</TabsTrigger>
            <TabsTrigger value={PickerTab.Upload}>{IMAGE_FIELD_COPY.uploadTab}</TabsTrigger>
          </TabsList>
          <TabsContent value={PickerTab.Library} className="flex flex-col gap-4 pt-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                id={MEDIA_FORM_IDS.pickerSearch}
                aria-label={MEDIA_COPY.search}
                placeholder={MEDIA_COPY.search}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="pl-9"
              />
            </div>
            <ul className="admin-stagger grid grid-cols-2 gap-3 sm:grid-cols-4" aria-busy={items === null}>
              {items === null
                ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
                    <li key={index}>
                      <Skeleton className="aspect-[4/3] rounded-xl" />
                    </li>
                  ))
                : visible.map((item) => {
                    const isSelected = selected?.id === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelected(item)}
                          onDoubleClick={() => choose(item)}
                          className={cn(
                            'group relative block w-full overflow-hidden rounded-xl ring-1 ring-glass-border transition outline-none focus-visible:ring-3 focus-visible:ring-ring/60',
                            isSelected && 'ring-2 ring-primary',
                          )}
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            className="aspect-[4/3] w-full object-cover"
                            loading="lazy"
                          />
                          <span className="block truncate bg-glass-2 px-2 py-1 text-left text-xs">{item.name}</span>
                          {isSelected && (
                            <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                              <Check className="size-4" aria-hidden />
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
            </ul>
            {items !== null && visible.length === 0 && (
              <p className="text-center text-sm text-muted-foreground">{MEDIA_COPY.noMatches.description}</p>
            )}
          </TabsContent>
          <TabsContent value={PickerTab.Upload} className="pt-3">
            <UploadDropzone module={module} isSingle onUploaded={choose} />
          </TabsContent>
        </Tabs>
        {tab === PickerTab.Library && (
          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {EDITOR_COPY.cancel}
            </Button>
            <Button disabled={!selected} onClick={() => selected && choose(selected)}>
              {IMAGE_FIELD_COPY.select}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
