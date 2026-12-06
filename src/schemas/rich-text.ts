import { z } from 'zod'
import { RICH_TEXT_LINK_PATTERN } from '@/constants/content'
import { CONTENT_MESSAGES } from '@/constants/validation'
import { RichTextMark, RichTextNode } from '@/enums/rich-text'

const markSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal(RichTextMark.Bold) }),
  z.object({ type: z.literal(RichTextMark.Italic) }),
  z.object({
    type: z.literal(RichTextMark.Link),
    attrs: z.object({ href: z.string().regex(RICH_TEXT_LINK_PATTERN, CONTENT_MESSAGES.linkHref) }),
  }),
])

const textSchema = z.object({
  type: z.literal(RichTextNode.Text),
  text: z.string(),
  marks: z.array(markSchema).optional(),
})

const hardBreakSchema = z.object({ type: z.literal(RichTextNode.HardBreak) })

const paragraphSchema = z.object({
  type: z.literal(RichTextNode.Paragraph),
  content: z.array(z.discriminatedUnion('type', [textSchema, hardBreakSchema])).optional(),
})

const listItemSchema = z.object({
  type: z.literal(RichTextNode.ListItem),
  content: z.array(paragraphSchema, { error: CONTENT_MESSAGES.nestedList }),
})

const listSchema = z.object({
  type: z.enum([RichTextNode.BulletList, RichTextNode.OrderedList]),
  content: z.array(listItemSchema),
})

/** A limited Tiptap document: paragraphs and flat lists with bold / italic / link (D-009). */
export const richTextDocSchema = z.object({
  type: z.literal(RichTextNode.Doc),
  content: z.array(z.union([paragraphSchema, listSchema])),
})

export { listItemSchema, listSchema, markSchema, paragraphSchema, textSchema }
