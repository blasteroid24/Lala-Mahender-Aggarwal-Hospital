'use client'

import { useState } from 'react'
import { ImageIcon, Search, Upload } from 'lucide-react'
import { EmptyState } from '@/components/admin/EmptyState'
import { StatusPill } from '@/components/admin/StatusPill'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { MEDIA_COPY, MEDIA_FILTER_LABELS, MEDIA_FORM_IDS } from '@/constants/admin/media'
import { AdminModule, StatusTone } from '@/enums/admin'
import { MediaFilter } from '@/enums/media'
import { matchesMediaFilter, matchesMediaSearch } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { MediaLibraryScreenProps } from '@/types/admin/editors'
import { MediaDetailSheet } from './MediaDetailSheet'
import { UploadDropzone } from './UploadDropzone'

export function MediaLibraryScreen({ items, canEdit }: MediaLibraryScreenProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState(MediaFilter.All)
  const [openId, setOpenId] = useState<string | null>(null)
  const [isUploadOpen, setUploadOpen] = useState(false)

  const pool = items.filter((item) => matchesMediaFilter(item, filter))
  const shown = pool.filter((item) => matchesMediaSearch(item, query))
  // Looked up from the latest props, so the sheet shows saved changes straight away
  const open = items.find((item) => item.id === openId) ?? null

  return (
    <section
      aria-labelledby="media-title"
      className="glass glass-hero flex flex-col gap-5 rounded-[1.75rem] p-5 md:p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="media-title" className="font-heading text-lg font-bold">
            {MEDIA_COPY.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {canEdit ? MEDIA_COPY.description : MEDIA_COPY.readOnly}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusPill tone={StatusTone.Info}>{MEDIA_COPY.count(shown.length, pool.length)}</StatusPill>
          {canEdit && (
            <Button className="rounded-full" onClick={() => setUploadOpen(true)}>
              <Upload aria-hidden /> {MEDIA_COPY.upload}
            </Button>
          )}
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id={MEDIA_FORM_IDS.search}
            type="search"
            aria-label={MEDIA_COPY.search}
            placeholder={MEDIA_COPY.search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
          />
        </div>
        <div role="group" aria-label={MEDIA_COPY.filters} className="flex flex-wrap gap-1 rounded-full bg-glass-1 p-1">
          {Object.values(MediaFilter).map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={filter === value ? 'default' : 'ghost'}
              aria-pressed={filter === value}
              className="rounded-full"
              onClick={() => setFilter(value)}
            >
              {MEDIA_FILTER_LABELS[value]}
            </Button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title={items.length ? MEDIA_COPY.noMatches.title : MEDIA_COPY.empty.title}
          description={items.length ? MEDIA_COPY.noMatches.description : MEDIA_COPY.empty.description}
        />
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {shown.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-label={MEDIA_COPY.open(item.name)}
                onClick={() => setOpenId(item.id)}
                className="group flex w-full flex-col overflow-hidden rounded-xl border border-glass-border bg-glass-1 text-left transition-colors hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <img
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className={cn('aspect-[4/3] w-full object-cover', item.deletedAt && 'opacity-50 grayscale')}
                />
                <span className="flex flex-col gap-1 p-2.5">
                  <span className="truncate text-xs font-medium">{item.name}</span>
                  <span className="flex flex-wrap gap-1">
                    {item.deletedAt ? (
                      <StatusPill tone={StatusTone.Danger}>{MEDIA_COPY.inBin}</StatusPill>
                    ) : (
                      !item.usage.length && (
                        <StatusPill tone={StatusTone.Neutral}>{MEDIA_FILTER_LABELS[MediaFilter.Unused]}</StatusPill>
                      )
                    )}
                    {!item.alt.trim() && <StatusPill tone={StatusTone.Warning}>{MEDIA_COPY.missingAlt}</StatusPill>}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <MediaDetailSheet item={open} canEdit={canEdit} onOpenChange={(isOpen) => !isOpen && setOpenId(null)} />

      <Dialog open={isUploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{MEDIA_COPY.upload}</DialogTitle>
            <DialogDescription>{MEDIA_COPY.dropHint}</DialogDescription>
          </DialogHeader>
          <UploadDropzone module={AdminModule.Media} onUploaded={() => undefined} />
        </DialogContent>
      </Dialog>
    </section>
  )
}
