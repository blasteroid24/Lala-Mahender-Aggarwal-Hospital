import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Geist, Instrument_Serif, Montserrat, Plus_Jakarta_Sans } from 'next/font/google'
import { ICONS, SITE_LANGUAGE, SITE_LOCALE, SITE_URL, THEME_COLOR, titleTemplate } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getImages, pickImage } from '@/server/content/media'
import { getSetting } from '@/server/content/settings'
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

export async function generateMetadata(): Promise<Metadata> {
  const [branding, seo] = await Promise.all([getSetting(SettingKey.Branding), getSetting(SettingKey.Seo)])
  const ogImage = pickImage(await getImages([seo.ogImageId]), seo.ogImageId)
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.defaultTitle, template: titleTemplate(branding.shortName) },
    description: seo.defaultDescription,
    applicationName: branding.shortName,
    icons: ICONS,
    openGraph: {
      type: 'website',
      locale: SITE_LOCALE,
      siteName: branding.name,
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      images: ogImage ? [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }] : [],
    },
  }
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
