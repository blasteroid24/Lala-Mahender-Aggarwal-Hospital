import type { ReactNode } from 'react'
import type { Speciality } from '@/types/content'
import type { ContactSettings } from '@/types/settings'

export type BookingPreset = { speciality?: string; doctorId?: string }

/** Booking helpers plus the site data the (hidden) booking and doctor screens need. */
export type BookingContextValue = {
  openBooking: (preset?: BookingPreset) => void
  specialities: Speciality[]
  contact: ContactSettings
}

export type BookingProviderProps = { specialities: Speciality[]; contact: ContactSettings; children: ReactNode }
