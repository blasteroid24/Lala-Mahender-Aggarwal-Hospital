import type { z } from 'zod'
import type {
  listItemSchema,
  listSchema,
  markSchema,
  paragraphSchema,
  richTextDocSchema,
  textSchema,
} from '@/schemas/rich-text'

export type RichTextDoc = z.infer<typeof richTextDocSchema>
export type RichTextParagraph = z.infer<typeof paragraphSchema>
export type RichTextList = z.infer<typeof listSchema>
export type RichTextListItem = z.infer<typeof listItemSchema>
export type RichTextText = z.infer<typeof textSchema>
export type RichTextMarkValue = z.infer<typeof markSchema>

export type RichTextProps = { doc: RichTextDoc; className?: string }
