'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { EDIT_ATTR, EDIT_VIEW_ONLY, PreviewMessage } from '@/constants/edit-targets'

/** A part's outline, in page coordinates. */
type Box = { top: number; left: number; width: number; height: number; label: string; readOnly: boolean }

const SELECTOR = `[${EDIT_ATTR.target}]`
const OUTLINE_PX = 2
const LABEL_OFFSET_PX = 26
/** Above everything the site draws (its sticky header, dialogs). */
const OVERLAY_Z = 2147483000
const HOVER_COLOUR = '#0b7a8a'
const SELECTED_COLOUR = '#0f4c81'

/** A region wrapper is `display: contents` (no box of its own): its outline is the union of its children's. */
function boxOf(region: Element): Box | null {
  const rects = [...region.children]
    .map((child) => child.getBoundingClientRect())
    .filter((rect) => rect.width > 0 && rect.height > 0)
  if (!rects.length) return null
  const top = Math.min(...rects.map((rect) => rect.top))
  const left = Math.min(...rects.map((rect) => rect.left))
  const bottom = Math.max(...rects.map((rect) => rect.bottom))
  const right = Math.max(...rects.map((rect) => rect.right))
  return {
    top: top + window.scrollY,
    left: left + window.scrollX,
    width: right - left,
    height: bottom - top,
    label: region.getAttribute(EDIT_ATTR.label) ?? '',
    readOnly: region.hasAttribute(EDIT_ATTR.readOnly),
  }
}

const regionOf = (target: EventTarget | null) => (target instanceof Element ? target.closest(SELECTOR) : null)
const regionByKey = (key: string) => document.querySelector(`[${EDIT_ATTR.target}="${CSS.escape(key)}"]`)

function postToEditor(message: object) {
  if (window.parent !== window) window.parent.postMessage(message, window.location.origin)
}

/**
 * Runs inside the editor's preview frame only. Hovering a part outlines it with its name; clicking tells the editor
 * which part to open. Links, buttons and forms on the page do nothing while editing. The editor can ask the page to
 * re-render with the latest drafts (keeping the scroll position) and to outline the part being edited.
 */
export function EditOverlay() {
  const router = useRouter()
  const [hovered, setHovered] = useState<Element | null>(null)
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [boxes, setBoxes] = useState<{ hover: Box | null; selected: Box | null }>({ hover: null, selected: null })
  const frameRef = useRef(0)

  // Pointer and click handling, capture phase so the site's own handlers never run
  useEffect(() => {
    const onOver = (event: MouseEvent) => setHovered(regionOf(event.target))
    const onLeave = () => setHovered(null)
    const onClick = (event: MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      const region = regionOf(event.target)
      if (region) postToEditor({ type: PreviewMessage.Edit, target: region.getAttribute(EDIT_ATTR.target) })
    }
    const block = (event: Event) => {
      event.preventDefault()
      event.stopPropagation()
    }
    document.addEventListener('mouseover', onOver, true)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.addEventListener('click', onClick, true)
    document.addEventListener('submit', block, true)
    document.addEventListener('auxclick', block, true)
    return () => {
      document.removeEventListener('mouseover', onOver, true)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('submit', block, true)
      document.removeEventListener('auxclick', block, true)
    }
  }, [])

  // Messages from the editor (same origin only)
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return
      const data = event.data as { type?: string; target?: string | null }
      if (data.type === PreviewMessage.Refresh) router.refresh()
      if (data.type === PreviewMessage.Select) {
        const key = data.target ?? null
        setSelectedKey(key)
        if (key) regionByKey(key)?.firstElementChild?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      }
    }
    window.addEventListener('message', onMessage)
    postToEditor({ type: PreviewMessage.Ready })
    return () => window.removeEventListener('message', onMessage)
  }, [router])

  // Outlines follow their parts while the page animates, scrolls or reflows
  useEffect(() => {
    const tick = () => {
      const selected = selectedKey ? regionByKey(selectedKey) : null
      setBoxes((previous) => {
        const next = { hover: hovered ? boxOf(hovered) : null, selected: selected ? boxOf(selected) : null }
        return JSON.stringify(next) === JSON.stringify(previous) ? previous : next
      })
      frameRef.current = window.requestAnimationFrame(tick)
    }
    tick()
    return () => window.cancelAnimationFrame(frameRef.current)
  }, [hovered, selectedKey])

  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: OVERLAY_Z }}>
      {boxes.selected && <Outline box={boxes.selected} colour={SELECTED_COLOUR} />}
      {boxes.hover && <Outline box={boxes.hover} colour={HOVER_COLOUR} isDashed />}
    </div>
  )
}

function Outline({ box, colour, isDashed = false }: { box: Box; colour: string; isDashed?: boolean }) {
  const labelAbove = box.top - window.scrollY > LABEL_OFFSET_PX
  return (
    <div
      style={{
        position: 'absolute',
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
        outline: `${OUTLINE_PX}px ${isDashed ? 'dashed' : 'solid'} ${colour}`,
        outlineOffset: -OUTLINE_PX,
        background: isDashed ? 'rgb(11 122 138 / 0.06)' : 'transparent',
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: labelAbove ? -LABEL_OFFSET_PX : OUTLINE_PX,
          background: colour,
          color: '#fff',
          font: '600 12px/1 system-ui, sans-serif',
          padding: '6px 10px',
          borderRadius: 6,
          whiteSpace: 'nowrap',
        }}
      >
        {box.label}
        {box.readOnly && ` · ${EDIT_VIEW_ONLY}`}
      </span>
    </div>
  )
}
