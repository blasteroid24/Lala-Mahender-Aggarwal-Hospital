import { Hero } from './components/Hero'
import { StatsBand } from './components/StatsBand'
import { SpecialitiesSection } from './components/SpecialitiesSection'
import { TechnologySection } from './components/TechnologySection'
import { DoctorsSection } from './components/DoctorsSection'
import { LegacyBanner } from './components/LegacyBanner'
import { StoriesSection } from './components/StoriesSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { PackagesSection } from './components/PackagesSection'
import { FaqSection } from './components/FaqSection'
import { BookingSection } from './components/BookingSection'
import { features } from '@/config/features'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <SpecialitiesSection />
      <TechnologySection />
      {features.showDoctors && <DoctorsSection />}
      <LegacyBanner />
      <StoriesSection />
      <TestimonialsSection />
      {features.showBooking && <PackagesSection />}
      <FaqSection />
      {features.showBooking && <BookingSection />}
    </>
  )
}
