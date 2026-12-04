/** Node types of the limited Tiptap documents we store (D-009). */
export enum RichTextNode {
  Doc = 'doc',
  Paragraph = 'paragraph',
  Text = 'text',
  BulletList = 'bulletList',
  OrderedList = 'orderedList',
  ListItem = 'listItem',
  HardBreak = 'hardBreak',
}

/** Inline marks allowed in rich text. */
export enum RichTextMark {
  Bold = 'bold',
  Italic = 'italic',
  Link = 'link',
}
