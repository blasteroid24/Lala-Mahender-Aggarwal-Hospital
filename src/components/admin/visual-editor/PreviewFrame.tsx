'use client'

import { useEffect, useRef, useState } from 'react'
import { PREVIEW_WIDTH_PX } from '@/constants/admin/visual-editor'
import type { PreviewFrameProps } from '@/types/admin/visual-editor'

/** The website in a frame, rendered at a computer or phone width and scaled down to fit the column. */
export function PreviewFrame({ src, device, title, frameRef }: PreviewFrameProps) {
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

  const width = PREVIEW_WIDTH_PX[device]
  const scale = box.width ? Math.min(1, box.width / width) : 1
  return (
    <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden rounded-xl bg-white ring-1 ring-glass-border">
      {box.width > 0 && (
        <iframe
          ref={frameRef}
          src={src}
          title={title}
          style={{ width, height: box.height / scale, transform: `scale(${scale})` }}
          className="absolute top-0 left-1/2 origin-top -translate-x-1/2 border-0 bg-white"
        />
      )}
    </div>
  )
}
