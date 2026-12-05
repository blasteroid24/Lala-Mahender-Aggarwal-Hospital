'use client'

import { memo } from 'react'
import { Pencil, Trash2, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { StatusPill } from '@/components/admin/StatusPill'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { StatusTone } from '@/enums/admin'
import { cn } from '@/lib/utils'
import type { ListRowProps } from '@/types/admin/editor'

/** One item of a content list: thumbnail, name, show/hide switch, edit, history and delete. Memoised: ListEditor
 *  keeps each row's props stable, so opening a dialog doesn't re-render the whole list. */
export const ListRow = memo(function ListRow({
  summary,
  isActive,
  draft,
  canEdit,
  isPending,
  onToggle,
  onEdit,
  onDelete,
  history,
}: ListRowProps) {
  const { title, subtitle, thumbnail } = summary
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      {thumbnail !== undefined && (
        <span className="size-12 shrink-0 overflow-hidden rounded-lg bg-glass-3 ring-1 ring-glass-border">
          {thumbnail && <img src={thumbnail.src} alt="" className="size-full object-cover" loading="lazy" />}
        </span>
      )}
      <button
        type="button"
        onClick={onEdit}
        className={cn(
          'min-w-0 flex-1 rounded-md text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        )}
      >
        <span className={cn('block truncate text-sm font-medium', !isActive && 'opacity-60')}>{title}</span>
        {subtitle && <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>}
        {/* Under the name, so a narrow panel never squeezes the name out */}
        {(draft || !isActive) && (
          <span className="mt-1 flex flex-wrap gap-1">
            {draft && <StatusPill tone={StatusTone.Warning}>{EDITOR_COPY.draftPill}</StatusPill>}
            {!isActive && <StatusPill tone={StatusTone.Neutral}>{EDITOR_COPY.hiddenPill}</StatusPill>}
          </span>
        )}
      </button>
      <div className="flex shrink-0 items-center gap-1">
        {canEdit && (
          <Switch
            checked={isActive}
            disabled={isPending}
            onCheckedChange={onToggle}
            aria-label={EDITOR_COPY.showItem(title)}
            className="mr-2"
          />
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`${canEdit ? EDITOR_COPY.edit : EDITOR_COPY.view}: ${title}`}
          onClick={onEdit}
        >
          {canEdit ? <Pencil aria-hidden /> : <Eye aria-hidden />}
        </Button>
        {history}
        {canEdit && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`${EDITOR_COPY.delete}: ${title}`}
            className="text-muted-foreground hover:text-destructive"
            onClick={onDelete}
          >
            <Trash2 aria-hidden />
          </Button>
        )}
      </div>
    </div>
  )
})
