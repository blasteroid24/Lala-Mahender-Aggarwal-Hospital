import { Fragment, type ReactNode } from 'react'
import { RICH_TEXT_LINK_PATTERN, WEB_LINK_PATTERN } from '@/constants/content'
import { cn } from '@/lib/utils'
import { RichTextMark, RichTextNode } from '@/enums/rich-text'
import type { RichTextList, RichTextParagraph, RichTextProps, RichTextText } from '@/types/rich-text'

/** Applies bold / italic / link marks; only http(s), mailto, tel, #anchor and site paths are rendered as links. */
function renderText(node: RichTextText, key: number): ReactNode {
  const marked = (node.marks ?? []).reduce<ReactNode>((content, mark) => {
    if (mark.type === RichTextMark.Bold) return <strong>{content}</strong>
    if (mark.type === RichTextMark.Italic) return <em>{content}</em>
    const { href } = mark.attrs
    // Checked again here, not only on save: older or hand-edited rows never reach the page as unsafe links
    if (!RICH_TEXT_LINK_PATTERN.test(href)) return content
    const external = WEB_LINK_PATTERN.test(href) ? { target: '_blank', rel: 'noreferrer' } : {}
    return (
      <a href={href} className="underline underline-offset-2" {...external}>
        {content}
      </a>
    )
  }, node.text)
  return <Fragment key={key}>{marked}</Fragment>
}

function Paragraph({ node, className }: { node: RichTextParagraph; className?: string }) {
  return (
    <p className={className}>
      {(node.content ?? []).map((inline, i) =>
        inline.type === RichTextNode.Text ? renderText(inline, i) : <br key={i} />,
      )}
    </p>
  )
}

function List({ node }: { node: RichTextList }) {
  const Tag = node.type === RichTextNode.OrderedList ? 'ol' : 'ul'
  return (
    <Tag className={Tag === 'ol' ? 'list-decimal pl-5' : 'list-disc pl-5'}>
      {node.content.map((item, i) => (
        <li key={i}>
          {item.content.map((paragraph, j) => (
            <Paragraph key={j} node={paragraph} />
          ))}
        </li>
      ))}
    </Tag>
  )
}

/**
 * Renders a stored rich-text document (D-009). A single paragraph renders as one <p> carrying `className`,
 * so it looks exactly like plain text; longer documents get a wrapper with spacing.
 */
export function RichText({ doc, className }: RichTextProps) {
  const [first] = doc.content
  if (doc.content.length === 1 && first.type === RichTextNode.Paragraph) {
    return <Paragraph node={first} className={className} />
  }
  return (
    <div className={cn('space-y-3', className)}>
      {doc.content.map((block, i) =>
        block.type === RichTextNode.Paragraph ? <Paragraph key={i} node={block} /> : <List key={i} node={block} />,
      )}
    </div>
  )
}
