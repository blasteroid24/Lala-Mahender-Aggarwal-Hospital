'use client'

import { useEffect, useRef } from 'react'
import { ADMIN_BACKDROP } from '@/constants/admin/shell'

/** The full-screen render behind every admin screen (D-050): the hospital emblem in a cool fog. One image per theme,
 *  shown by CSS. It drifts a few pixels with the pointer (fine pointers only, never with reduced motion). */
export function AdminBackdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    const canDrift =
      window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || !canDrift) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * -2 * ADMIN_BACKDROP.parallaxPx
        const y = (event.clientY / window.innerHeight - 0.5) * -2 * ADMIN_BACKDROP.parallaxPx
        element.style.setProperty('--drift-x', `${x.toFixed(1)}px`)
        element.style.setProperty('--drift-y', `${y.toFixed(1)}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="admin-backdrop" aria-hidden>
      <div ref={ref} className="admin-backdrop__layer">
        <div
          className="admin-backdrop__image admin-backdrop__image--dark"
          style={{ backgroundImage: `url(${ADMIN_BACKDROP.dark})` }}
        />
        <div
          className="admin-backdrop__image admin-backdrop__image--light"
          style={{ backgroundImage: `url(${ADMIN_BACKDROP.light})` }}
        />
      </div>
    </div>
  )
}
