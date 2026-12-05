import type { Metadata, Viewport } from 'next'
import { siteFontVariables } from '@/app/fonts'
import { SiteChrome } from '@/components/layout/SiteChrome'
import { SITE_LANGUAGE, SITE_LOCALE, SITE_URL, THEME_COLOR, titleTemplate } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { getImages, pickImage } from '@/server/content/media'
import { getSetting, getSiteIcons } from '@/server/content/settings'
import type { SiteLayoutProps } from '@/types/layout'
import '../globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const [branding, seo, icons] = await Promise.all([
    getSetting(SettingKey.Branding),
    getSetting(SettingKey.Seo),
    getSiteIcons(),
  ])
  const ogImage = pickImage(await getImages([seo.ogImageId]), seo.ogImageId)
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.defaultTitle, template: titleTemplate(branding.shortName) },
    description: seo.defaultDescription,
    applicationName: branding.shortName,
    icons,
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

/** Root layout of the public site. The admin panel has its own root layout (admin/layout.tsx), so neither ships
 *  the other's CSS or JavaScript. */
export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <html lang={SITE_LANGUAGE} className={siteFontVariables}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
