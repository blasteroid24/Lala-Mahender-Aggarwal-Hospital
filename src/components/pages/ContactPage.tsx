import { Clock, Mail, MapPin, Navigation, Phone, Siren } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { AccentTitle } from '@/components/site/AccentTitle'
import { EditRegion } from '@/components/site/EditRegion'
import { EditTarget } from '@/enums/edit-target'
import { PageHero } from '@/components/site/PageHero'
import { heroAccentCls } from '@/constants/site'
import { Reveal } from '@/components/site/Reveal'
import { BookingForm } from '@/components/booking/BookingForm'
import { features } from '@/config/features'
import { cn } from '@/lib/utils'
import type { ContactPageProps } from '@/types/pages'
import type { ContactLinks, ContactSettings } from '@/types/settings'

const contactChannels = (contact: ContactSettings, links: ContactLinks) =>
  [
    { icon: Siren, label: '24/7 Emergency', value: contact.emergencyPhone, href: links.emergency, tone: 'alert' },
    { icon: Phone, label: 'Appointments', value: contact.phone, href: links.call },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat with us', href: links.whatsapp },
    { icon: Mail, label: 'Email', value: contact.email, href: links.mail },
  ] as const

export function ContactPage({ contact, hours, links, hero, marks }: ContactPageProps) {
  const channels = contactChannels(contact, links)
  return (
    <>
      <EditRegion marks={marks} target={EditTarget.ContactIntro}>
        <PageHero
          crumb="Contact"
          title={<AccentTitle title={hero.title} accent={hero.accent} accentClassName={heroAccentCls} />}
          description={hero.description}
        />
      </EditRegion>

      <EditRegion marks={marks} target={EditTarget.ContactDetails}>
        <section className="bg-white pb-20 md:pb-28">
          <div className="container-x -mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex h-full items-center gap-4 rounded-3xl border border-line bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span
                    className={cn(
                      'grid size-12 shrink-0 place-items-center rounded-2xl transition-colors',
                      'tone' in c
                        ? 'bg-alert-soft text-alert group-hover:bg-alert group-hover:text-white'
                        : 'bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white',
                    )}
                  >
                    <c.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{c.label}</span>
                    <span className="block truncate font-semibold">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="container-x mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              {features.showBooking ? (
                <div className="rounded-[32px] border border-line bg-white p-6 shadow-lift md:p-10">
                  <h2 className="text-3xl">Request an appointment</h2>
                  <p className="mt-2 mb-8 text-muted">We’ll call you back to confirm your slot.</p>
                  <BookingForm />
                </div>
              ) : (
                <div className="flex h-full flex-col rounded-[32px] border border-line bg-white p-6 shadow-lift md:p-10">
                  <h2 className="text-3xl">Talk to our care team</h2>
                  <p className="mt-2 text-muted">
                    Call or message us and we’ll guide you to the right specialist — for appointments, reports,
                    insurance or any question at all.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <a href={links.call} className="btn btn-primary py-4 text-base">
                      <Phone className="size-5" /> Call {contact.phone}
                    </a>
                    <a href={links.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost py-4 text-base">
                      <FaWhatsapp className="size-5" /> WhatsApp us
                    </a>
                  </div>
                  <dl className="mt-auto grid gap-4 border-t border-line pt-8 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-brand-600 uppercase">OPD</dt>
                      <dd className="mt-1 text-ink-soft">{hours.opd}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wider text-alert uppercase">Emergency</dt>
                      <dd className="mt-1 text-ink-soft">{hours.emergency}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-4 lg:col-span-5">
              <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[32px] border border-line bg-canvas">
                <iframe
                  title="Hospital location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full grayscale-[0.3]"
                />
              </div>
              <div className="rounded-[28px] bg-brand-950 p-7 text-brand-100/80">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-mint-400" />
                  <span className="text-white">{contact.address}</span>
                </p>
                <p className="mt-4 flex items-start gap-3 text-sm">
                  <Clock className="mt-0.5 size-5 shrink-0 text-mint-400" />
                  <span>
                    OPD: {hours.opd}
                    <br />
                    Emergency: {hours.emergency}
                  </span>
                </p>
                <a href={links.directions} target="_blank" rel="noreferrer" className="btn btn-light mt-6">
                  <Navigation className="size-4" /> Get directions
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </EditRegion>
    </>
  )
}
