import { Geist, Instrument_Serif, Montserrat, Plus_Jakarta_Sans } from 'next/font/google'
import { cn } from '@/lib/utils'

// Shared by both root layouts — `(site)/layout.tsx` and `admin/layout.tsx` — and `global-not-found.tsx`
const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-jakarta' })
const montserrat = Montserrat({ subsets: ['latin'], display: 'swap', variable: '--font-montserrat-family' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument',
})

/** CSS variables for every public-site font. */
export const siteFontVariables = cn(geist.variable, jakarta.variable, montserrat.variable, instrument.variable)

/** The admin panel only uses Geist (UI text) and Montserrat (headings). */
export const adminFontVariables = cn(geist.variable, montserrat.variable)
