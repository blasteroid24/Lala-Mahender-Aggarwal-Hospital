'use client'

import { ListEditor } from '@/components/admin/content/ListEditor'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { FAQS_EDITOR } from '@/constants/admin/editors'
import { ContentEntity } from '@/enums/content'
import { faqInputSchema } from '@/schemas/content'
import type { FaqsEditorProps } from '@/types/admin/editors'

const ANSWER_ROWS = 5

export function FaqsEditor({ items, canEdit }: FaqsEditorProps) {
  return (
    <ListEditor
      entity={ContentEntity.Faq}
      title={FAQS_EDITOR.title}
      description={FAQS_EDITOR.description}
      items={items}
      canEdit={canEdit}
      schema={faqInputSchema}
      newValues={{ question: '', answer: '' }}
      summarize={(values) => ({ title: values.question, subtitle: values.answer })}
      fields={
        <>
          <TextInputField name="question" label={FAQS_EDITOR.question} hint={FAQS_EDITOR.questionHint} />
          <TextInputField name="answer" label={FAQS_EDITOR.answer} hint={FAQS_EDITOR.answerHint} rows={ANSWER_ROWS} />
        </>
      }
    />
  )
}
