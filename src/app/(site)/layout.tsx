import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { BookingProvider } from '@/components/booking/BookingProvider'
import { contactLinks } from '@/lib/contact'
import { getSiteSettings } from '@/server/content/settings'
import { getSpecialities } from '@/server/content/specialities'
import type { SiteLayoutProps } from '@/types/layout'

/** Public site chrome: one header and footer for every page. */
export default async function SiteLayout({ children }: SiteLayoutProps) {
  const [settings, specialities] = await Promise.all([getSiteSettings(), getSpecialities()])
  const links = contactLinks(settings.contact)
  return (
    <MotionProvider>
      <BookingProvider specialities={specialities} contact={settings.contact}>
        <div className="flex min-h-screen flex-col bg-white font-sans text-navy-900 [&_*:focus-visible]:outline-coral-500">
          <SiteHeader settings={settings} links={links} />
          <main className="flex-1">{children}</main>
          <SiteFooter settings={settings} links={links} specialities={specialities} />
        </div>
      </BookingProvider>
    </MotionProvider>
  )
}
