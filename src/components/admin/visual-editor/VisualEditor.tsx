'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, ExternalLink, Eye, Monitor, Search, Smartphone, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/admin/StatusPill'
import { PreviewFrame } from './PreviewFrame'
import { PreviewMessage } from '@/constants/edit-targets'
import {
  CONTENT_SAVED_EVENT,
  DEFAULT_PREVIEW_DEVICE,
  EDITOR_PAGES,
  VISUAL_EDITOR_COPY as COPY,
  editorHref,
  findEditTarget,
  findEditorPage,
  targetForContent,
} from '@/constants/admin/visual-editor'
import { StatusTone } from '@/enums/admin'
import { EditTarget } from '@/enums/edit-target'
import { PreviewDevice } from '@/enums/website'
import { useAdminAction } from '@/hooks/use-admin-action'
import { cn } from '@/lib/utils'
import { discardDraft } from '@/server/actions/drafts'
import type { DraftEntry } from '@/types/admin/drafts'
import type { VisualEditorProps } from '@/types/admin/visual-editor'
import { ChangesSheet, PublishButton } from './ChangesSheet'

const DEVICES = [
  { device: PreviewDevice.Desktop, label: COPY.desktop, icon: Monitor },
  { device: PreviewDevice.Phone, label: COPY.phone, icon: Smartphone },
]

/**
 * The visual editor (stage 8, D-050): the website with unpublished changes in a frame; click a part (or pick it from
 * the list) to edit it in the panel on the left; changes are drafts until Publish. The selected part lives in the
 * URL, so the server renders its editors with the drafted values.
 */
export function VisualEditor({ page, target, targets, drafts, panel }: VisualEditorProps) {
  const router = useRouter()
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [device, setDevice] = useState(DEFAULT_PREVIEW_DEVICE)
  const pageConfig = findEditorPage(page)
  const targetConfig = findEditTarget(target ?? undefined)
  const mine = drafts.filter((entry) => entry.canEdit)
  const here = targetConfig
    ? drafts.filter((entry) => targetForContent(entry.entity, entry.entityId, page)?.key === targetConfig.key)
    : []

  const post = useCallback((message: object) => {
    frameRef.current?.contentWindow?.postMessage(message, window.location.origin)
  }, [])

  const open = useCallback(
    (nextPage: typeof page, nextTarget: EditTarget | null) =>
      router.replace(editorHref(nextPage, nextTarget), { scroll: false }),
    [router],
  )

  // Clicks in the preview open that part; when the page (re)loads it outlines the selected part again
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return
      const data = event.data as { type?: string; target?: string }
      if (data.type === PreviewMessage.Edit && findEditTarget(data.target)) open(page, data.target as EditTarget)
      if (data.type === PreviewMessage.Ready) post({ type: PreviewMessage.Select, target })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [open, page, post, target])

  useEffect(() => post({ type: PreviewMessage.Select, target }), [post, target])

  // Every draft save, discard or publish re-renders the preview in place (scroll position kept)
  useEffect(() => {
    const refresh = () => post({ type: PreviewMessage.Refresh })
    window.addEventListener(CONTENT_SAVED_EVENT, refresh)
    return () => window.removeEventListener(CONTENT_SAVED_EVENT, refresh)
  }, [post])

  const showEntry = (entry: DraftEntry) => {
    const found = targetForContent(entry.entity, entry.entityId, page)
    if (!found) return
    open(found.page ?? page, found.key)
  }

  return (
    <div className="flex flex-col gap-3 lg:h-[calc(100svh-6.5rem)]">
      <div className="glass flex flex-wrap items-center gap-2 rounded-[1.25rem] p-2">
        <nav aria-label={COPY.pages} className="flex flex-wrap rounded-full bg-glass-1 p-0.5">
          {EDITOR_PAGES.map((config) => (
            <Button
              key={config.page}
              size="sm"
              variant={config.page === page ? 'default' : 'ghost'}
              className="rounded-full"
              aria-current={config.page === page ? 'page' : undefined}
              onClick={() => open(config.page, targetConfig?.page === null ? targetConfig.key : null)}
            >
              {config.title}
            </Button>
          ))}
        </nav>
        <div role="group" aria-label={COPY.device} className="hidden rounded-full bg-glass-1 p-0.5 lg:flex">
          {DEVICES.map(({ device: value, label, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              size="icon-sm"
              variant={device === value ? 'default' : 'ghost'}
              className="rounded-full"
              aria-pressed={device === value}
              aria-label={label}
              title={label}
              onClick={() => setDevice(value)}
            >
              <Icon aria-hidden />
            </Button>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="rounded-full" onClick={() => open(page, EditTarget.PageSettings)}>
          <Search aria-hidden /> {COPY.pageSettings}
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          nativeButton={false}
          aria-label={COPY.openSite}
          title={COPY.openSite}
          render={<a href={pageConfig.publicPath} target="_blank" rel="noreferrer" />}
        >
          <ExternalLink aria-hidden />
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <ChangesSheet drafts={drafts} onShow={showEntry} />
          <PublishButton count={mine.length} />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 gap-3">
        <aside
          aria-label={targetConfig?.label ?? COPY.pickTitle}
          className="flex w-full min-w-0 shrink-0 flex-col gap-3 overflow-y-auto lg:w-[26rem] lg:pr-1"
        >
          {targetConfig ? (
            // Keyed by the part, so each newly opened panel slides in from the preview's side
            <div
              key={targetConfig.key}
              className="flex animate-in flex-col gap-3 duration-400 ease-out fade-in slide-in-from-right-4"
            >
              <header className="glass flex items-start gap-2 rounded-[1.25rem] p-3 pl-4">
                <div className="min-w-0 flex-1">
                  <h2 className="font-heading text-base font-bold">{targetConfig.label}</h2>
                  {!targets.find((item) => item.key === targetConfig.key)?.canEdit &&
                    targetConfig.key !== EditTarget.PageSettings && (
                      <StatusPill tone={StatusTone.Neutral}>{COPY.viewOnly}</StatusPill>
                    )}
                </div>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label={COPY.close}
                  title={COPY.close}
                  onClick={() => open(page, null)}
                >
                  <X aria-hidden />
                </Button>
              </header>
              {here.length > 0 && <PendingHere entries={here} />}
              {panel}
            </div>
          ) : (
            <TargetPicker targets={targets} onPick={(key) => open(page, key)} />
          )}
        </aside>
        <div className="hidden min-w-0 flex-1 flex-col lg:flex">
          <PreviewFrame
            key={`${page}-${device}`}
            frameRef={frameRef}
            src={pageConfig.previewPath}
            device={device}
            title={COPY.previewTitle(pageConfig.title)}
          />
        </div>
      </div>
    </div>
  )
}

/** The page's parts as a list — for keyboards, screen readers and phones (where the preview is hidden). */
function TargetPicker({
  targets,
  onPick,
}: {
  targets: VisualEditorProps['targets']
  onPick: (key: EditTarget) => void
}) {
  return (
    <section className="glass glass-hero flex animate-in flex-col gap-3 rounded-[1.75rem] p-5 duration-400 ease-out fade-in slide-in-from-left-4">
      <div>
        <h2 className="font-heading text-lg font-bold">{COPY.pickTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{COPY.pickHint}</p>
        <p className="mt-1 text-sm text-muted-foreground lg:hidden">{COPY.mobileHint}</p>
      </div>
      <ul className="admin-stagger flex flex-col gap-1">
        {targets.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              onClick={() => onPick(item.key)}
              className="group flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors outline-none hover:bg-glass-2 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {!item.canEdit && <Eye className="size-4 text-muted-foreground" aria-label={COPY.viewOnly} />}
              <ChevronRight
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Unpublished changes to the open part, each with Discard. */
function PendingHere({ entries }: { entries: DraftEntry[] }) {
  const { run, isPending } = useAdminAction()
  return (
    <section className="glass rounded-[1.25rem] p-3 pl-4" aria-label={COPY.pendingHere}>
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{COPY.pendingHere}</h3>
      <ul className="mt-2 flex flex-col gap-1">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-center gap-2 text-sm">
            <span className={cn('min-w-0 flex-1 truncate', entry.conflict && 'text-warning')}>{entry.label}</span>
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
          </li>
        ))}
      </ul>
    </section>
  )
}
