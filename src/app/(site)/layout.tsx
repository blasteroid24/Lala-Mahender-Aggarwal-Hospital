import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { siteFontVariables } from '@/app/fonts'
import { SiteChrome } from '@/components/layout/SiteChrome'
import { SiteIntro } from '@/components/site/SiteIntro'
import { features } from '@/config/features'
import { SITE_INTRO_SCRIPT } from '@/constants/site-intro'
import { SITE_LANGUAGE, SITE_LOCALE, SITE_URL, THEME_COLOR, titleTemplate } from '@/constants/seo'
import { SettingKey } from '@/enums/content'
import { env } from '@/env'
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
    verification: { google: env.GOOGLE_SITE_VERIFICATION },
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
    // The intro script marks <html> before React hydrates it
    <html lang={SITE_LANGUAGE} className={siteFontVariables} suppressHydrationWarning>
      <body>
        {features.siteIntro && (
          <>
            {/* Static string from constants, not stored content */}
            <script dangerouslySetInnerHTML={{ __html: SITE_INTRO_SCRIPT }} />
            <SiteIntro />
          </>
        )}
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
