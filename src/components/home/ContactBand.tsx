import { FaWhatsapp } from 'react-icons/fa6'
import { Clock, MapPin, Phone, Siren } from 'lucide-react'
import { hospital } from '@/data/site'
import { Reveal } from '@/components/site/Reveal'
import { cn } from '@/lib/utils'
import {
  btnCoral,
  btnNavy,
  callHref,
  container,
  directionsHref,
  emergencyHref,
  headingCls,
  mailHref,
  outlineBtn,
  whatsappHref,
} from '@/constants/site'
import { HomeSection } from '@/enums/routes'

/** "Visit or reach us" band at the bottom of the homepage. */
export function ContactBand() {
  return (
    <section id={HomeSection.Contact} aria-labelledby="t3-contact" className="bg-navy-50 py-16 md:py-20">
      <div className={container}>
        <Reveal>
          <div className="grid overflow-hidden rounded-2xl border border-navy-100 bg-white lg:grid-cols-[1.7fr_1fr]">
            <div className="p-7 sm:p-10">
              <h2 id="t3-contact" className={cn(headingCls, 'text-[28px] leading-tight md:text-[34px]')}>
                Visit or reach us
              </h2>
              <p className="mt-2 text-[15px] text-navy-900/75">
                Our front desk will guide you to the right specialist.
              </p>
              <dl className="mt-8 grid gap-6 sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-navy-600 uppercase">
                    <MapPin className="size-4" aria-hidden="true" /> Address
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-navy-900">{hospital.address}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-navy-600 uppercase">
                    <Clock className="size-4" aria-hidden="true" /> Hours
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-navy-900">
                    OPD: {hospital.hours.opd}
                    <br />
                    Emergency: {hospital.hours.emergency}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-navy-600 uppercase">
                    <Phone className="size-4" aria-hidden="true" /> Phone
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-navy-900">
                    <a href={callHref} className="hover:text-navy-600 hover:underline">
                      {hospital.phone}
                    </a>
                    <br />
                    <a href={mailHref} className="break-all hover:text-navy-600 hover:underline">
                      {hospital.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={directionsHref} target="_blank" rel="noreferrer" className={btnNavy}>
                  <MapPin className="size-4" aria-hidden="true" />
                  Get directions
                </a>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className={cn(outlineBtn, 'px-5 py-3')}>
                  <FaWhatsapp className="size-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>
            <div className="flex flex-col justify-center bg-coral-50 p-7 sm:p-10 lg:border-l lg:border-coral-100">
              <p className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-coral-700 uppercase">
                <Siren className="size-4" aria-hidden="true" /> Emergency · {hospital.hours.emergency}
              </p>
              <p className={cn(headingCls, 'mt-3 text-[22px] leading-snug')}>In an emergency, call us straight away.</p>
              <a href={emergencyHref} className={cn(btnCoral, 'mt-6 self-start px-6 py-3.5 text-base')}>
                <Phone className="size-4" aria-hidden="true" />
                {hospital.emergencyPhone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
