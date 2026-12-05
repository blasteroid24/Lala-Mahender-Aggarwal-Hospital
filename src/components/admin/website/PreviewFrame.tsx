'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { PREVIEW_SCROLL_RETRY_MS, PREVIEW_WIDTH_PX } from '@/constants/admin/website'
import type { PreviewFrameProps } from '@/types/admin/website'

/** The real website in a frame, rendered at a computer or phone width and scaled down to fit the column. */
export function PreviewFrame({ src, anchor, device, title }: PreviewFrameProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const element = boxRef.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setBox({ width: entry.contentRect.width, height: entry.contentRect.height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // The site resets the scroll position while it starts up, so the URL's #anchor isn't enough: scroll the
  // (same-origin) page to the section once it has loaded, and again shortly after
  const retryRef = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(retryRef.current), [])
  const scrollToSection = useCallback(
    (frame: HTMLIFrameElement) => {
      if (!anchor) return
      const scroll = () => frame.contentDocument?.getElementById(anchor)?.scrollIntoView({ block: 'start' })
      scroll()
      window.clearTimeout(retryRef.current)
      retryRef.current = window.setTimeout(scroll, PREVIEW_SCROLL_RETRY_MS)
    },
    [anchor],
  )

  const width = PREVIEW_WIDTH_PX[device]
  const scale = box.width ? Math.min(1, box.width / width) : 1
  return (
    <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden rounded-xl bg-white ring-1 ring-glass-border">
      {box.width > 0 && (
        <iframe
          src={src}
          title={title}
          onLoad={(event) => scrollToSection(event.currentTarget)}
          style={{ width, height: box.height / scale, transform: `scale(${scale})` }}
          className="absolute top-0 left-1/2 origin-top -translate-x-1/2 border-0 bg-white"
        />
      )}
    </div>
  )
}
