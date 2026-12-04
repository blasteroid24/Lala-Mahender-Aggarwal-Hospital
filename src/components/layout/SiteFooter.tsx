import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6'
import { Clock, Mail, MapPin, Phone, Siren } from 'lucide-react'
import { hospital, specialities } from '@/data/site'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/site/Logo'
import {
  btnCoral,
  callHref,
  container,
  directionsHref,
  emergencyHref,
  homeSectionHref,
  mailHref,
  specialityHref,
} from '@/constants/site'
import { AppRoute, HomeSection } from '@/enums/routes'

const socials = [
  { label: 'Facebook', href: hospital.socials.facebook, Icon: FaFacebookF },
  { label: 'Instagram', href: hospital.socials.instagram, Icon: FaInstagram },
  { label: 'LinkedIn', href: hospital.socials.linkedin, Icon: FaLinkedinIn },
  { label: 'YouTube', href: hospital.socials.youtube, Icon: FaYoutube },
]

const linkCls = 'text-white/75 transition-colors hover:text-white'

/** Site-wide footer: emergency strip, quick links, specialities and contact details. */
export function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-[15px] text-white/75">
      {/* Emergency strip */}
      <div className="border-b border-white/10">
        <div
          className={cn(container, 'flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center')}
        >
          <p className="flex items-center gap-3 font-montserrat text-[17px] font-semibold text-white">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-coral-600">
              <Siren className="size-5" aria-hidden="true" />
            </span>
            24 × 7 Emergency & Ambulance
          </p>
          <a href={emergencyHref} className={btnCoral}>
            <Phone className="size-4" aria-hidden="true" />
            Call {hospital.emergencyPhone}
          </a>
        </div>
      </div>

      <div className={cn(container, 'grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]')}>
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-12 rounded-xl bg-white p-1" />
            <span className="font-montserrat text-[16px] leading-tight font-semibold text-white">{hospital.name}</span>
          </div>
          <p className="mt-5 max-w-xs leading-relaxed">
            A {hospital.tagline.toLowerCase()} caring for families since {hospital.established}.
          </p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-montserrat text-[15px] font-semibold text-white">Hospital</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href={homeSectionHref(HomeSection.Centres)} className={linkCls}>
                Centres of Excellence
              </Link>
            </li>
            <li>
              <Link href={homeSectionHref(HomeSection.Facilities)} className={linkCls}>
                Facilities
              </Link>
            </li>
            <li>
              <Link href={homeSectionHref(HomeSection.Stories)} className={linkCls}>
                Patient stories
              </Link>
            </li>
            <li>
              <Link href={homeSectionHref(HomeSection.Faq)} className={linkCls}>
                FAQ
              </Link>
            </li>
            <li>
              <Link href={AppRoute.About} className={linkCls}>
                About us
              </Link>
            </li>
            <li>
              <Link href={AppRoute.Contact} className={linkCls}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Specialities">
          <h2 className="font-montserrat text-[15px] font-semibold text-white">Specialities</h2>
          <ul className="mt-4 space-y-2.5">
            {specialities.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={specialityHref(s.slug)} className={linkCls}>
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={AppRoute.Specialities} className="font-semibold text-white hover:underline">
                All specialities →
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-montserrat text-[15px] font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3.5">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <a href={directionsHref} target="_blank" rel="noreferrer" className={linkCls}>
                {hospital.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <a href={callHref} className={linkCls}>
                {hospital.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <a href={mailHref} className={cn(linkCls, 'break-all')}>
                {hospital.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <span>OPD {hospital.hours.opd}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={cn(
            container,
            'flex flex-col gap-2 py-6 text-[13.5px] text-white/60 sm:flex-row sm:justify-between',
          )}
        >
          <p>© {hospital.name}. All rights reserved.</p>
          <p>Information on this site is for general guidance and is not medical advice.</p>
        </div>
      </div>
    </footer>
  )
}
