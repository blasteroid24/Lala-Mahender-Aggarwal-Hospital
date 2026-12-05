import { HeroSlider } from '@/components/home/HeroSlider'
import { HelpCard } from '@/components/home/HelpCard'
import { Centres } from '@/components/home/Centres'
import { Facilities, Quality, Stats, Testimonials } from '@/components/home/Sections'
import { Faq } from '@/components/home/Faq'
import { ContactBand } from '@/components/home/ContactBand'
import { EditRegion } from '@/components/site/EditRegion'
import { EditTarget } from '@/enums/edit-target'
import type { HomePageProps } from '@/types/pages'

/** Homepage — the "Assurance" design. */
export function HomePage({ data, marks }: HomePageProps) {
  const { settings, links, headings, slides, heroContext, quickLinks, specialities, stats } = data
  const { contact, branding } = settings
  return (
    <>
      <EditRegion marks={marks} target={EditTarget.HomeBanner}>
        <HeroSlider slides={slides} context={heroContext} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeHelp}>
        <HelpCard specialities={specialities} quickLinks={quickLinks} links={links} phone={contact.phone} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeCentres}>
        <Centres specialities={specialities} links={links} phone={contact.phone} heading={headings.centres} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeNumbers}>
        <Stats stats={stats} shortName={branding.shortName} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeFacilities}>
        <Facilities facilities={data.facilities} heading={headings.facilities} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeQuality}>
        <Quality points={data.qualityPoints} heading={headings.quality} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeStories}>
        <Testimonials testimonials={data.testimonials} heading={headings.stories} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeFaq}>
        <Faq faqs={data.faqs} links={links} phone={contact.phone} heading={headings.faq} />
      </EditRegion>
      <EditRegion marks={marks} target={EditTarget.HomeContact}>
        <ContactBand settings={settings} links={links} />
      </EditRegion>
    </>
  )
}
