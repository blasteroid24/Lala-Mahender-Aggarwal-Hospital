'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/admin/FormField'
import { SectionCard } from '@/components/admin/SectionCard'
import { UI_KIT_COPY } from '@/constants/admin/ui-kit'

const IDS = { heading: 'kit-heading', body: 'kit-body', tone: 'kit-tone', live: 'kit-live', newTab: 'kit-new-tab' }

/** Inputs, selects, toggles — including a field showing its error state. */
export function UiKitControls() {
  const [firstTone] = UI_KIT_COPY.selectOptions
  return (
    <SectionCard title={UI_KIT_COPY.inputs}>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label={UI_KIT_COPY.fieldLabel} htmlFor={IDS.heading} error={UI_KIT_COPY.fieldError}>
          <Input id={IDS.heading} aria-invalid />
        </FormField>
        <FormField label={UI_KIT_COPY.selectLabel} htmlFor={IDS.tone} hint={UI_KIT_COPY.fieldHint}>
          <Select items={[...UI_KIT_COPY.selectOptions]} defaultValue={firstTone.value}>
            <SelectTrigger id={IDS.tone} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {UI_KIT_COPY.selectOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <FormField label={UI_KIT_COPY.textareaLabel} htmlFor={IDS.body}>
          <Textarea id={IDS.body} rows={3} />
        </FormField>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Switch id={IDS.live} defaultChecked />
            <Label htmlFor={IDS.live}>{UI_KIT_COPY.switchLabel}</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id={IDS.newTab} />
            <Label htmlFor={IDS.newTab}>{UI_KIT_COPY.checkboxLabel}</Label>
          </div>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-medium">{UI_KIT_COPY.radioLabel}</legend>
            <RadioGroup defaultValue={UI_KIT_COPY.radioOptions[0].value}>
              {UI_KIT_COPY.radioOptions.map((option) => (
                <Label key={option.value} className="flex items-center gap-2 font-normal">
                  <RadioGroupItem value={option.value} /> {option.label}
                </Label>
              ))}
            </RadioGroup>
          </fieldset>
        </div>
      </div>
    </SectionCard>
  )
}
