'use client'

import { useEffect } from 'react'
import { FormProvider } from 'react-hook-form'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/admin/StatusPill'
import { FormIdsProvider } from '@/components/admin/fields/FormIds'
import { SETTING_LABELS } from '@/constants/admin/content'
import { EDITOR_COPY } from '@/constants/admin/editor'
import { StatusTone } from '@/enums/admin'
import { ContentEntity, type SettingKey } from '@/enums/content'
import { useAdminAction } from '@/hooks/use-admin-action'
import { useContentForm } from '@/hooks/use-content-form'
import { useUnsavedChangesWarning } from '@/hooks/use-unsaved-changes'
import { cn } from '@/lib/utils'
import type { SettingCardProps } from '@/types/admin/editor'
import { useContentActions } from './ContentActions'
import { HistoryButton } from './HistoryButton'

/** A card that edits one setting: its fields, Save (live straight away), Undo edits and History. */
export function SettingCard<K extends SettingKey>({
  settingKey,
  title,
  description,
  value,
  schema,
  canEdit,
  children,
  isMain = false,
}: SettingCardProps<K>) {
  const form = useContentForm(schema, value)
  const { isDirty } = form.formState
  const { run, isPending } = useAdminAction()
  const { saveSetting } = useContentActions()
  const formId = `setting-${settingKey}-form`
  useUnsavedChangesWarning(isDirty)

  // A restore (or another person's save) brings a new value from the server: show it unless the form has edits
  const { reset, formState } = form
  const serverValue = JSON.stringify(value)
  useEffect(() => {
    if (!formState.isDirty) reset(JSON.parse(serverValue))
    // Only react to a new server value, not to every keystroke
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverValue, reset])

  const onSubmit = form.handleSubmit((values) =>
    run(saveSetting, { key: settingKey, value: values }, () => form.reset(values)),
  )

  return (
    <section
      aria-labelledby={`${formId}-title`}
      className={cn('glass flex flex-col gap-5 rounded-[1.75rem] p-5 md:p-6', isMain && 'glass-hero')}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`${formId}-title`} className="font-heading text-lg font-bold">
            {title}
          </h2>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        <HistoryButton
          entity={ContentEntity.Setting}
          entityId={settingKey}
          name={SETTING_LABELS[settingKey]}
          isWide
          canRestore={canEdit}
        />
      </header>
      <FormProvider {...form}>
        <FormIdsProvider prefix={formId}>
          <form id={formId} onSubmit={onSubmit} noValidate>
            <fieldset disabled={!canEdit} className="flex flex-col gap-4">
              {children}
            </fieldset>
          </form>
        </FormIdsProvider>
      </FormProvider>
      {canEdit && (
        <footer className="flex flex-wrap items-center justify-end gap-2">
          {isDirty && <StatusPill tone={StatusTone.Warning}>{EDITOR_COPY.unsaved}</StatusPill>}
          <Button type="button" variant="ghost" disabled={!isDirty || isPending} onClick={() => form.reset()}>
            {EDITOR_COPY.undo}
          </Button>
          <Button
            type="submit"
            form={formId}
            className="rounded-full"
            disabled={!isDirty || isPending}
            aria-busy={isPending}
          >
            {isPending && <Loader2 className="animate-spin" aria-hidden />}
            {isPending ? EDITOR_COPY.saving : EDITOR_COPY.saveDraft}
          </Button>
        </footer>
      )}
    </section>
  )
}
