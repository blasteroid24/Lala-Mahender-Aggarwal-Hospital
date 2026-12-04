import { HeroSlider } from '@/components/home/HeroSlider'
import { HelpCard } from '@/components/home/HelpCard'
import { Centres } from '@/components/home/Centres'
import { Facilities, Quality, Stats, Testimonials } from '@/components/home/Sections'
import { Faq } from '@/components/home/Faq'
import { ContactBand } from '@/components/home/ContactBand'

/** Homepage — the "Assurance" design. */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <HelpCard />
      <Centres />
      <Stats />
      <Facilities />
      <Quality />
      <Testimonials />
      <Faq />
      <ContactBand />
    </>
  )
}
