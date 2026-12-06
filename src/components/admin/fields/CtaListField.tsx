'use client'

import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FieldDescription, FieldError, FieldLegend, FieldSet } from '@/components/ui/field'
import { HERO_EDITOR } from '@/constants/admin/editors'
import { LIST_FIELD_COPY } from '@/constants/admin/editor'
import { LINK_ACTION_OPTIONS } from '@/constants/admin/options'
import { HERO_MAX_CTAS } from '@/constants/content'
import { LinkAction } from '@/enums/content'
import { useFieldError } from '@/hooks/use-field-error'
import type { BaseFieldProps } from '@/types/admin/fields'
import { SelectField } from './SelectField'
import { TextInputField } from './TextInputField'

const NEW_CTA = { label: '', action: LinkAction.Call }

/** Up to two buttons on a hero slide: text + what it does (+ a page for internal links). */
export function CtaListField({ name, label, hint }: BaseFieldProps) {
  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({ control, name })
  const actions: { action?: LinkAction }[] = useWatch({ control, name }) ?? []
  const error = useFieldError(name)

  return (
    <FieldSet>
      <FieldLegend variant="label">{label}</FieldLegend>
      {hint && <FieldDescription>{hint}</FieldDescription>}
      <ol className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <li key={field.id} className="flex flex-col gap-3 rounded-xl border border-glass-border bg-glass-1 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">{LIST_FIELD_COPY.button(index + 1)}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={LIST_FIELD_COPY.remove(LIST_FIELD_COPY.button(index + 1))}
                onClick={() => remove(index)}
              >
                <X aria-hidden />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInputField name={`${name}.${index}.label`} label={HERO_EDITOR.buttonLabel} />
              <SelectField
                name={`${name}.${index}.action`}
                label={HERO_EDITOR.buttonAction}
                options={LINK_ACTION_OPTIONS}
              />
            </div>
            {actions[index]?.action === LinkAction.InternalLink && (
              <TextInputField
                name={`${name}.${index}.href`}
                label={HERO_EDITOR.buttonHref}
                hint={HERO_EDITOR.buttonHrefHint}
              />
            )}
          </li>
        ))}
      </ol>
      {fields.length < HERO_MAX_CTAS && (
        <Button type="button" variant="outline" size="sm" className="self-start" onClick={() => append(NEW_CTA)}>
          <Plus aria-hidden /> {LIST_FIELD_COPY.addButton}
        </Button>
      )}
      <FieldError>{fields.length === 0 ? undefined : error}</FieldError>
    </FieldSet>
  )
}
