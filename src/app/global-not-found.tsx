import type { Metadata } from 'next'
import { siteFontVariables } from '@/app/fonts'
import { SiteChrome } from '@/components/layout/SiteChrome'
import { NotFoundContent } from '@/components/pages/NotFoundContent'
import { ICONS, PAGE_META, SITE_LANGUAGE } from '@/constants/seo'
import './globals.css'

export const metadata: Metadata = { ...PAGE_META.notFound, icons: ICONS }

/** For URLs that match no route. With two root layouts (site + admin) there is no shared layout, so this renders
 *  the whole document with the site chrome. */
export default function GlobalNotFound() {
  return (
    <html lang={SITE_LANGUAGE} className={siteFontVariables}>
      <body>
        <SiteChrome>
          <NotFoundContent />
        </SiteChrome>
      </body>
    </html>
  )
}
