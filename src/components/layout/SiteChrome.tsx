import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { BookingProvider } from '@/components/booking/BookingProvider'
import { EditRegion } from '@/components/site/EditRegion'
import { EditTarget } from '@/enums/edit-target'
import { liveSource, loadChrome } from '@/server/content/source'
import type { SiteChromeProps, SiteChromeViewProps } from '@/types/layout'

/** Header, footer and providers around a page, from already-loaded data (the website or the editor's preview). */
export function SiteChromeView({ settings, specialities, links, marks, children }: SiteChromeViewProps) {
  return (
    <MotionProvider>
      <BookingProvider specialities={specialities} contact={settings.contact}>
        <div className="flex min-h-screen flex-col bg-white font-sans text-navy-900 [&_*:focus-visible]:outline-coral-500">
          <EditRegion marks={marks} target={EditTarget.Header}>
            <SiteHeader settings={settings} links={links} />
          </EditRegion>
          <main className="flex-1">{children}</main>
          <EditRegion marks={marks} target={EditTarget.Footer}>
            <SiteFooter settings={settings} links={links} specialities={specialities} />
          </EditRegion>
        </div>
      </BookingProvider>
    </MotionProvider>
  )
}

/** Public site chrome: one header and footer for every page (also used by the global 404). */
export async function SiteChrome({ children }: SiteChromeProps) {
  return <SiteChromeView {...await loadChrome(liveSource)}>{children}</SiteChromeView>
}
