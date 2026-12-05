'use client'

import type { KeyboardEvent, MouseEvent } from 'react'
import { IMAGE_FIELD_COPY } from '@/constants/admin/editor'
import { FOCAL_POINT_KEY_STEP_PERCENT } from '@/constants/admin/content'
import { HERO_FOCUS_MAX_PERCENT } from '@/constants/content'
import type { FocalPointPickerProps } from '@/types/admin/fields'

const clamp = (value: number) => Math.round(Math.min(HERO_FOCUS_MAX_PERCENT, Math.max(0, value)))

const KEY_MOVES: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

/** Click (or use the arrow keys) to choose the point of the photo that stays in view when it's cropped. */
export function FocalPointPicker({ image, x, y, onChange }: FocalPointPickerProps) {
  function onClick(event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    onChange(
      clamp(((event.clientX - box.left) / box.width) * HERO_FOCUS_MAX_PERCENT),
      clamp(((event.clientY - box.top) / box.height) * HERO_FOCUS_MAX_PERCENT),
    )
  }

  function onKeyDown(event: KeyboardEvent) {
    const move = KEY_MOVES[event.key]
    if (!move) return
    event.preventDefault()
    onChange(clamp(x + move[0] * FOCAL_POINT_KEY_STEP_PERCENT), clamp(y + move[1] * FOCAL_POINT_KEY_STEP_PERCENT))
  }

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        aria-label={`${IMAGE_FIELD_COPY.focusLabel}: ${x}%, ${y}%`}
        onClick={onClick}
        onKeyDown={onKeyDown}
        className="relative w-full max-w-sm cursor-crosshair overflow-hidden rounded-xl ring-1 ring-glass-border outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <img src={image.src} alt="" width={image.width} height={image.height} className="block h-auto w-full" />
        <span
          aria-hidden
          className="pointer-events-none absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary/70 shadow-glass"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      </button>
      <p className="text-xs text-muted-foreground">{IMAGE_FIELD_COPY.focusHint}</p>
    </div>
  )
}
