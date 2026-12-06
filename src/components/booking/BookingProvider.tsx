'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { BookingContextValue, BookingPreset, BookingProviderProps } from '@/types/booking'
import { BookingDialog } from './BookingDialog'

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ specialities, contact, children }: BookingProviderProps) {
  const [open, setOpen] = useState(false)
  const [preset, setPreset] = useState<BookingPreset>({})

  const openBooking = useCallback((p: BookingPreset = {}) => {
    setPreset(p)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openBooking, specialities, contact }), [openBooking, specialities, contact])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog open={open} preset={preset} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
