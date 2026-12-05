import { Suspense } from 'react'
import type { Metadata } from 'next'
import { siteFontVariables } from '@/app/fonts'
import { EditOverlay } from '@/components/preview/EditOverlay'
import { SITE_LANGUAGE } from '@/constants/seo'
import type { SiteLayoutProps } from '@/types/layout'
import '../globals.css'

export const metadata: Metadata = { title: 'Preview', robots: { index: false, follow: false } }

/**
 * The visual editor's preview (stage 8, D-050): the real public pages, rendered with unpublished drafts for signed-in
 * admins only, inside the editor's frame. Its own root layout, so it shares nothing with the cached website.
 */
export default function PreviewLayout({ children }: SiteLayoutProps) {
  return (
    <html lang={SITE_LANGUAGE} className={siteFontVariables}>
      <body>
        <Suspense fallback={null}>{children}</Suspense>
        <EditOverlay />
      </body>
    </html>
  )
}
