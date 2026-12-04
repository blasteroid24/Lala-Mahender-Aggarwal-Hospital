import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Geist, Instrument_Serif, Montserrat, Plus_Jakarta_Sans } from 'next/font/google'
import { hospital } from '@/data/site'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  ICONS,
  OG_IMAGE,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_URL,
  THEME_COLOR,
  TITLE_TEMPLATE,
} from '@/constants/seo'
import './globals.css'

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: TITLE_TEMPLATE },
  description: DEFAULT_DESCRIPTION,
  applicationName: hospital.shortName,
  icons: ICONS,
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    siteName: hospital.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
}

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={SITE_LANGUAGE}
      className={`${geist.variable} ${jakarta.variable} ${montserrat.variable} ${instrument.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
