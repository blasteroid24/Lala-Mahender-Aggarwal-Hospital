'use client'

import { useState } from 'react'
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Bold, Italic, Link2, Link2Off, List, ListOrdered } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RICH_TEXT_COPY } from '@/constants/admin/editor'
import { RICH_TEXT_LINK_PATTERN } from '@/constants/content'
import { cn } from '@/lib/utils'
import type { RichTextEditorProps } from '@/types/admin/fields'

/** Only what the public renderer supports (D-009): paragraphs, flat lists, bold, italic, links. */
const EXTENSIONS = [
  StarterKit.configure({
    heading: false,
    blockquote: false,
    codeBlock: false,
    code: false,
    strike: false,
    underline: false,
    horizontalRule: false,
    link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
  }),
]

/** Limited rich-text editor (Tiptap). The value is Tiptap JSON, validated again on the server. */
export function RichTextEditor({ id, value, onChange, isInvalid }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: EXTENSIONS,
    content: value as object,
    // Rendered on the client only — avoids a hydration mismatch
    immediatelyRender: false,
    editorProps: {
      attributes: {
        id,
        'aria-multiline': 'true',
        role: 'textbox',
        class:
          'min-h-32 px-3 py-2 text-sm outline-none [&_a]:text-primary [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5',
      },
    },
    onUpdate: ({ editor: current }) => onChange(current.getJSON()),
  })

  return (
    <div
      aria-invalid={isInvalid}
      className={cn(
        'rounded-xl border border-input bg-glass-3 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
        isInvalid && 'border-destructive ring-destructive/20',
      )}
    >
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  )
}

function Toolbar({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current.isActive('bold'),
      italic: current.isActive('italic'),
      bulletList: current.isActive('bulletList'),
      orderedList: current.isActive('orderedList'),
      link: current.isActive('link'),
    }),
  })
  const chain = () => editor.chain().focus()
  const buttons = [
    { label: RICH_TEXT_COPY.bold, icon: Bold, isActive: state.bold, run: () => chain().toggleBold().run() },
    { label: RICH_TEXT_COPY.italic, icon: Italic, isActive: state.italic, run: () => chain().toggleItalic().run() },
    {
      label: RICH_TEXT_COPY.bulletList,
      icon: List,
      isActive: state.bulletList,
      run: () => chain().toggleBulletList().run(),
    },
    {
      label: RICH_TEXT_COPY.orderedList,
      icon: ListOrdered,
      isActive: state.orderedList,
      run: () => chain().toggleOrderedList().run(),
    },
  ]
  return (
    <div role="toolbar" aria-label={RICH_TEXT_COPY.toolbar} className="flex gap-1 border-b border-input p-1">
      {buttons.map(({ label, icon: Icon, isActive, run }) => (
        <Button
          key={label}
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={isActive}
          className={cn(isActive && 'bg-primary/15 text-primary')}
          onClick={run}
        >
          <Icon aria-hidden />
        </Button>
      ))}
      <LinkButton editor={editor} isActive={state.link} />
    </div>
  )
}

function LinkButton({ editor, isActive }: { editor: Editor; isActive: boolean }) {
  const [href, setHref] = useState('')
  const isValid = RICH_TEXT_LINK_PATTERN.test(href)
  if (isActive) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={RICH_TEXT_COPY.unlink}
        onClick={() => editor.chain().focus().extendMarkRange('link').unsetLink().run()}
      >
        <Link2Off aria-hidden />
      </Button>
    )
  }
  return (
    <Popover onOpenChange={(open) => open && setHref('')}>
      <PopoverTrigger render={<Button type="button" variant="ghost" size="icon-sm" aria-label={RICH_TEXT_COPY.link} />}>
        <Link2 aria-hidden />
      </PopoverTrigger>
      <PopoverContent className="flex w-80 flex-col gap-2">
        <Input
          aria-label={RICH_TEXT_COPY.linkPrompt}
          placeholder={RICH_TEXT_COPY.linkPrompt}
          value={href}
          onChange={(event) => setHref(event.target.value.trim())}
        />
        <Button
          type="button"
          size="sm"
          disabled={!isValid}
          onClick={() => editor.chain().focus().extendMarkRange('link').setLink({ href }).run()}
        >
          {RICH_TEXT_COPY.apply}
        </Button>
      </PopoverContent>
    </Popover>
  )
}
