import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { DoctorsPage } from '@/components/pages/DoctorsPage'
import { features } from '@/config/features'
import { PAGE_META } from '@/constants/seo'

export const metadata: Metadata = PAGE_META.doctors

/** Hidden until doctor data comes from the HMIS integration (features.showDoctors). */
export default function Page() {
  if (!features.showDoctors) notFound()
  return (
    // useSearchParams needs a Suspense boundary for static rendering
    <Suspense>
      <DoctorsPage />
    </Suspense>
  )
}
