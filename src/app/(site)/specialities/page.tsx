import type { Metadata } from 'next'
import { SpecialitiesPage } from '@/components/pages/SpecialitiesPage'
import { PAGE_META } from '@/constants/seo'

export const metadata: Metadata = PAGE_META.specialities

export default function Page() {
  return <SpecialitiesPage />
}
