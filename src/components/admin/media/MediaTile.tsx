'use client'

import { memo } from 'react'
import { StatusPill } from '@/components/admin/StatusPill'
import { MEDIA_COPY, MEDIA_FILTER_LABELS } from '@/constants/admin/media'
import { StatusTone } from '@/enums/admin'
import { MediaFilter } from '@/enums/media'
import { cn } from '@/lib/utils'
import type { MediaTileProps } from '@/types/admin/media'

/** One image in the media library grid. Memoised: typing in the search box re-renders the screen, not every tile. */
export const MediaTile = memo(function MediaTile({ item, onOpen }: MediaTileProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(item.id)}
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
          <span className="truncate text-xs font-medium">
            <span className="sr-only">{MEDIA_COPY.openPrefix} </span>
            {item.name}
          </span>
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
  )
})
