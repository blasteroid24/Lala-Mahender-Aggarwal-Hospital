'use client'

import { useMemo, useState, useTransition } from 'react'
import { History, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { StatusPill } from '@/components/admin/StatusPill'
import { EDITOR_COPY, FIELD_LABELS, HISTORY_COPY } from '@/constants/admin/editor'
import { StatusTone } from '@/enums/admin'
import { useAdminAction } from '@/hooks/use-admin-action'
import { formatDateTime } from '@/lib/admin-format'
import { diffSnapshots } from '@/lib/content-diff'
import { getVersions } from '@/server/actions/content'
import { useContentActions } from './ContentActions'
import type { VersionEntry } from '@/types/admin/content'
import type { FieldChange, HistoryButtonProps } from '@/types/admin/history'

/** Wrapper key of list snapshots ({ isActive, values }) — left out of field names. */
const VALUES_KEY = 'values'
const IMAGE_FIELD = /[iI]mageId$/
const IS_ACTIVE_FIELD = 'isActive'
const TRUE_TEXT = String(true)

function fieldName(path: string[]) {
  return path
    .filter((segment) => segment !== VALUES_KEY)
    .map((segment) => (/^\d+$/.test(segment) ? `${Number(segment) + 1}` : (FIELD_LABELS[segment] ?? segment)))
    .join(' · ')
}

function displayValue(change: FieldChange, value: string) {
  const last = change.path.at(-1) ?? ''
  if (last === IS_ACTIVE_FIELD) return value === TRUE_TEXT ? HISTORY_COPY.visible : HISTORY_COPY.hidden
  if (IMAGE_FIELD.test(last)) return value ? HISTORY_COPY.image : HISTORY_COPY.noImage
  return value || HISTORY_COPY.emptyValue
}

/** "History" drawer: the last 10 saved versions, what each changes compared with the live one, and restore. */
export function HistoryButton({ entity, entityId, name, isWide = false, canRestore, onRestored }: HistoryButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [versions, setVersions] = useState<VersionEntry[] | null>(null)
  const [toRestore, setToRestore] = useState<string | null>(null)
  const [isLoading, startLoading] = useTransition()
  const { run, isPending } = useAdminAction()
  const { restoreVersion } = useContentActions()

  function onOpenChange(open: boolean) {
    setIsOpen(open)
    if (!open) return
    setVersions(null)
    startLoading(async () => setVersions(await getVersions({ entity, entityId })))
  }

  // What each older version changes compared with the live one — diffed once per fetch, not on every render
  const changesByVersion = useMemo(() => {
    const live = versions?.[0]
    return versions?.map((version, index) => (live && index > 0 ? diffSnapshots(version.snapshot, live.snapshot) : []))
  }, [versions])

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          isWide ? (
            <Button type="button" variant="outline" size="sm" />
          ) : (
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`${EDITOR_COPY.history}: ${name}`} />
          )
        }
      >
        <History aria-hidden /> {isWide && EDITOR_COPY.history}
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>
            {HISTORY_COPY.title} · {name}
          </SheetTitle>
          <SheetDescription>{HISTORY_COPY.description}</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-4 pb-6">
          {isLoading && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden /> {HISTORY_COPY.loading}
            </p>
          )}
          {versions?.length === 0 && <p className="text-sm text-muted-foreground">{HISTORY_COPY.empty}</p>}
          <ol className="flex flex-col gap-3">
            {versions?.map((version, index) => {
              const changes = changesByVersion?.[index] ?? []
              return (
                <li key={version.id} className="rounded-xl border border-glass-border bg-glass-1 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{formatDateTime(version.at)}</p>
                      <p className="text-xs text-muted-foreground">{HISTORY_COPY.by(version.byName)}</p>
                    </div>
                    {index === 0 ? (
                      <StatusPill tone={StatusTone.Success}>{HISTORY_COPY.current}</StatusPill>
                    ) : (
                      canRestore && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={isPending || changes.length === 0}
                          onClick={() => setToRestore(version.id)}
                        >
                          {HISTORY_COPY.restore}
                        </Button>
                      )
                    )}
                  </div>
                  {index > 0 && (
                    <div className="mt-2 text-xs">
                      {changes.length === 0 ? (
                        <p className="text-muted-foreground">{HISTORY_COPY.noChanges}</p>
                      ) : (
                        <dl className="flex flex-col gap-2">
                          {changes.map((change) => (
                            <div key={change.path.join('.')}>
                              <dt className="font-medium">{fieldName(change.path)}</dt>
                              <dd className="mt-0.5 grid gap-0.5">
                                <span className="text-muted-foreground">
                                  {HISTORY_COPY.then}: {displayValue(change, change.before)}
                                </span>
                                <span className="text-muted-foreground">
                                  {HISTORY_COPY.now}: {displayValue(change, change.after)}
                                </span>
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
        <ConfirmDialog
          open={toRestore !== null}
          onOpenChange={(open) => !open && setToRestore(null)}
          title={HISTORY_COPY.restoreConfirm.title}
          description={HISTORY_COPY.restoreConfirm.description}
          confirmLabel={HISTORY_COPY.restoreConfirm.confirm}
          isDestructive={false}
          onConfirm={() =>
            toRestore &&
            run(restoreVersion, { id: toRestore }, () => {
              setIsOpen(false)
              onRestored?.()
            })
          }
        />
      </SheetContent>
    </Sheet>
  )
}
