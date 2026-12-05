'use client'

import { CalendarCheck, Check } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { doctors } from '@/data/doctors'
import { features } from '@/config/features'
import { CONTENT_ICONS } from '@/constants/icons'
import { whatsappLink } from '@/lib/contact'
import { specialityEnquiry } from '@/constants/specialities'
import { RichText } from '@/components/site/RichText'
import type { SpecialitiesPageProps } from '@/types/pages'
import { AccentTitle } from '@/components/site/AccentTitle'
import { EditRegion } from '@/components/site/EditRegion'
import { EditTarget } from '@/enums/edit-target'
import { PageHero } from '@/components/site/PageHero'
import { SPECIALITIES_LIST_ANCHOR } from '@/constants/site'
import { heroAccentCls } from '@/constants/site'
import { Reveal } from '@/components/site/Reveal'
import { useBooking } from '@/components/booking/BookingProvider'

export function SpecialitiesPage({ specialities, whatsapp, hero, marks }: SpecialitiesPageProps) {
  const { openBooking } = useBooking()

  return (
    <>
      <EditRegion marks={marks} target={EditTarget.SpecialitiesIntro}>
        <PageHero
          crumb="Specialities"
          title={<AccentTitle title={hero.title} accent={hero.accent} accentClassName={heroAccentCls} />}
          description={hero.description}
        >
          <div className="mx-auto mt-10 flex max-w-4xl scrollbar-none gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center">
            {specialities.map((s) => {
              const Icon = CONTENT_ICONS[s.icon]
              return (
                <a
                  key={s.id}
                  href={`#${s.slug}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft transition hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon className="size-4 text-brand-500" /> {s.name.split(' &')[0]}
                </a>
              )
            })}
          </div>
        </PageHero>
      </EditRegion>

      <EditRegion marks={marks} target={EditTarget.SpecialitiesList}>
        <section id={SPECIALITIES_LIST_ANCHOR} className="section bg-white">
          <div className="container-x grid gap-5 md:grid-cols-2">
            {specialities.map((s, i) => {
              const team = features.showDoctors ? doctors.filter((d) => d.speciality === s.slug) : []
              const Icon = CONTENT_ICONS[s.icon]
              return (
                <Reveal key={s.id} delay={(i % 2) * 0.06}>
                  <article
                    id={s.slug}
                    className="group flex h-full scroll-mt-28 flex-col rounded-[28px] border border-line bg-white p-7 transition-all duration-500 hover:border-brand-200 hover:shadow-lift md:p-9"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                        <Icon className="size-7" strokeWidth={1.75} />
                      </span>
                      {team.length > 0 && (
                        <div className="flex -space-x-2">
                          {team.map((d) => (
                            <span
                              key={d.id}
                              title={d.name}
                              className="grid size-9 place-items-center rounded-full border-2 border-white bg-brand-100 text-xs font-bold text-brand-700"
                            >
                              {d.name.replace('Dr. ', '')[0]}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <h2 className="mt-7 text-2xl">{s.name}</h2>
                    <RichText doc={s.description} className="mt-3 flex-1 text-ink-soft" />
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.highlights.map((h) => (
                        <li
                          key={h}
                          className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1.5 text-xs font-medium text-ink-soft"
                        >
                          <Check className="size-3.5 text-mint-500" strokeWidth={3} /> {h}
                        </li>
                      ))}
                    </ul>
                    {features.showBooking ? (
                      <button
                        onClick={() => openBooking({ speciality: s.slug })}
                        className="btn mt-8 self-start border border-line bg-white text-ink hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                      >
                        <CalendarCheck className="size-4" /> Book a consultation
                      </button>
                    ) : (
                      <a
                        href={whatsappLink(whatsapp, specialityEnquiry(s.name))}
                        target="_blank"
                        rel="noreferrer"
                        className="btn mt-8 self-start border border-line bg-white text-ink hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                      >
                        <FaWhatsapp className="size-4" /> Ask about {s.name.split(' &')[0]}
                      </a>
                    )}
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>
      </EditRegion>
    </>
  )
}
