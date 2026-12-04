import { RichTextNode } from '@/enums/rich-text'
import type { RichTextDoc } from '@/types/rich-text'

/** Builds a document of plain paragraphs — used by the seed and for plain-text fallbacks. */
export function richTextFromParagraphs(...paragraphs: string[]): RichTextDoc {
  return {
    type: RichTextNode.Doc,
    content: paragraphs.map((text) => ({
      type: RichTextNode.Paragraph,
      content: [{ type: RichTextNode.Text, text }],
    })),
  }
}

/** Flattens a document to plain text (cards, search, meta descriptions). */
export function richTextToPlain(doc: RichTextDoc) {
  return doc.content
    .flatMap((block) =>
      block.type === RichTextNode.Paragraph ? [block] : block.content.flatMap((item) => item.content),
    )
    .map((paragraph) =>
      (paragraph.content ?? []).map((inline) => (inline.type === RichTextNode.Text ? inline.text : ' ')).join(''),
    )
    .join(' ')
    .trim()
}
