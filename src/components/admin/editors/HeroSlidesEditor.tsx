'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { CtaListField } from '@/components/admin/fields/CtaListField'
import { ImageField } from '@/components/admin/fields/ImageField'
import { SelectField } from '@/components/admin/fields/SelectField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { HERO_EDITOR } from '@/constants/admin/editors'
import { HERO_VARIANT_LABELS } from '@/constants/admin/editor'
import { HERO_VARIANT_OPTIONS } from '@/constants/admin/options'
import { HERO_FOCUS_CENTER_PERCENT } from '@/constants/content'
import { AdminModule } from '@/enums/admin'
import { ContentEntity, HeroSlideVariant } from '@/enums/content'
import { heroSlideInputSchema } from '@/schemas/content'
import type { HeroSlidesEditorProps } from '@/types/admin/editors'

const BODY_ROWS = 3

export function HeroSlidesEditor({ items, previews, canEdit }: HeroSlidesEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.HeroSlide}
      title={HERO_EDITOR.title}
      description={HERO_EDITOR.description}
      items={items}
      canEdit={canEdit}
      schema={heroSlideInputSchema}
      isWide
      newValues={{
        variant: HeroSlideVariant.Feature,
        label: '',
        eyebrow: '',
        title: '',
        titleAccent: '',
        body: '',
        imageId: null,
        imageFocusX: HERO_FOCUS_CENTER_PERCENT,
        imageFocusY: HERO_FOCUS_CENTER_PERCENT,
        ctas: [],
      }}
      summarize={(values) => ({
        title: values.label,
        subtitle: `${HERO_VARIANT_LABELS[values.variant].label} · ${values.title}`,
        thumbnail: values.imageId ? (previews[values.imageId] ?? null) : null,
      })}
      fields={
        <>
          <SelectField name="variant" label={HERO_EDITOR.variant} options={HERO_VARIANT_OPTIONS} />
          <TextInputField name="label" label={HERO_EDITOR.label} hint={HERO_EDITOR.labelHint} />
          <TextInputField name="eyebrow" label={HERO_EDITOR.eyebrow} hint={HERO_EDITOR.eyebrowHint} />
          <TextInputField name="title" label={HERO_EDITOR.title_} hint={HERO_EDITOR.titleHint} />
          <TextInputField name="titleAccent" label={HERO_EDITOR.titleAccent} hint={HERO_EDITOR.titleAccentHint} />
          <TextInputField name="body" label={HERO_EDITOR.body} hint={HERO_EDITOR.bodyHint} rows={BODY_ROWS} />
          <ImageField
            name="imageId"
            label={HERO_EDITOR.image}
            hint={HERO_EDITOR.imageHint}
            module={AdminModule.HeroSlider}
            previews={previews}
            focus={{ x: 'imageFocusX', y: 'imageFocusY' }}
          />
          <CtaListField name="ctas" label={HERO_EDITOR.buttons} hint={HERO_EDITOR.buttonsHint} />
        </>
      }
    />
  )
}
