'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { TESTIMONIALS_EDITOR } from '@/constants/admin/editors'
import { ContentEntity } from '@/enums/content'
import { testimonialInputSchema } from '@/schemas/content'
import type { TestimonialsEditorProps } from '@/types/admin/editors'

const QUOTE_ROWS = 5

export function TestimonialsEditor({ items, canEdit }: TestimonialsEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Testimonial}
      title={TESTIMONIALS_EDITOR.title}
      description={TESTIMONIALS_EDITOR.description}
      items={items}
      canEdit={canEdit}
      schema={testimonialInputSchema}
      newValues={{ quote: '', name: '', role: '' }}
      summarize={(values) => ({ title: values.name, subtitle: `${values.role} · “${values.quote}”` })}
      footer={<p className="text-xs text-muted-foreground">{TESTIMONIALS_EDITOR.footer}</p>}
      fields={
        <>
          <TextInputField
            name="quote"
            label={TESTIMONIALS_EDITOR.quote}
            hint={TESTIMONIALS_EDITOR.quoteHint}
            rows={QUOTE_ROWS}
          />
          <TextInputField name="name" label={TESTIMONIALS_EDITOR.name} hint={TESTIMONIALS_EDITOR.nameHint} />
          <TextInputField name="role" label={TESTIMONIALS_EDITOR.role} hint={TESTIMONIALS_EDITOR.roleHint} />
        </>
      }
    />
  )
}
