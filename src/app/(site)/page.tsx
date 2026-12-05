import { HeroSlider } from '@/components/home/HeroSlider'
import { HelpCard } from '@/components/home/HelpCard'
import { Centres } from '@/components/home/Centres'
import { Facilities, Quality, Stats, Testimonials } from '@/components/home/Sections'
import { Faq } from '@/components/home/Faq'
import { ContactBand } from '@/components/home/ContactBand'
import { bannerEyebrow } from '@/constants/hero-slider'
import { SettingKey } from '@/enums/content'
import { contactLinks } from '@/lib/contact'
import {
  getFacilities,
  getFaqs,
  getHeroSlides,
  getQualityPoints,
  getQuickLinks,
  getStats,
  getTestimonials,
} from '@/server/content/home'
import { getSetting, getSiteSettings } from '@/server/content/settings'
import { getSpecialities } from '@/server/content/specialities'

/** Homepage — the "Assurance" design. */
export default async function HomePage() {
  const [settings, headings, slides, quickLinks, specialities, stats, facilities, qualityPoints, testimonials, faqs] =
    await Promise.all([
      getSiteSettings(),
      getSetting(SettingKey.HomeHeadings),
      getHeroSlides(),
      getQuickLinks(),
      getSpecialities(),
      getStats(),
      getFacilities(),
      getQualityPoints(),
      getTestimonials(),
      getFaqs(),
    ])
  const { branding, contact, hours } = settings
  const links = contactLinks(contact)

  return (
    <>
      <HeroSlider
        slides={slides}
        context={{
          links,
          emergencyPhone: contact.emergencyPhone,
          bannerEyebrow: bannerEyebrow(branding.tagline, branding.established),
          emergencyEyebrow: hours.emergency,
        }}
      />
      <HelpCard specialities={specialities} quickLinks={quickLinks} links={links} phone={contact.phone} />
      <Centres specialities={specialities} links={links} phone={contact.phone} heading={headings.centres} />
      <Stats stats={stats} shortName={branding.shortName} />
      <Facilities facilities={facilities} heading={headings.facilities} />
      <Quality points={qualityPoints} heading={headings.quality} />
      <Testimonials testimonials={testimonials} heading={headings.stories} />
      <Faq faqs={faqs} links={links} phone={contact.phone} heading={headings.faq} />
      <ContactBand settings={settings} links={links} />
    </>
  )
}
