import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { BookingProvider } from '@/components/booking/BookingProvider'

/** Public site chrome: one header and footer for every page. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <BookingProvider>
        <div className="flex min-h-screen flex-col bg-white font-sans text-navy-900 [&_*:focus-visible]:outline-coral-500">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </BookingProvider>
    </MotionProvider>
  )
}
