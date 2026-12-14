import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6'
import { Clock, Mail, MapPin, Phone, Siren } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/site/Logo'
import { FOOTER_SPECIALITY_COUNT } from '@/constants/content'
import { btnCoral, container, homeSectionHref, specialityHref } from '@/constants/site'
import { AppRoute, HomeSection } from '@/enums/routes'
import type { SiteFooterProps } from '@/types/layout'
import type { SocialsSettings } from '@/types/settings'

/** Social profiles with a link set; a blank link hides the icon. */
const socialLinks = (socials: SocialsSettings) =>
  [
    { label: 'Facebook', href: socials.facebook, Icon: FaFacebookF },
    { label: 'Instagram', href: socials.instagram, Icon: FaInstagram },
    { label: 'LinkedIn', href: socials.linkedin, Icon: FaLinkedinIn },
    { label: 'YouTube', href: socials.youtube, Icon: FaYoutube },
  ].filter((social) => social.href)

const linkCls = 'text-white/75 transition-colors hover:text-white'

/** Site-wide footer: emergency strip, quick links, specialities and contact details. */
export function SiteFooter({ settings, links, specialities }: SiteFooterProps) {
  const { branding, contact, hours, socials } = settings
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
          <a href={links.emergency} className={btnCoral}>
            <Phone className="size-4" aria-hidden="true" />
            Call {contact.emergencyPhone}
          </a>
        </div>
      </div>

      <div className={cn(container, 'grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]')}>
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-12 rounded-xl bg-white p-1" src={settings.logoSrc} />
            <span className="font-montserrat text-[16px] leading-tight font-semibold text-white">{branding.name}</span>
          </div>
          <p className="mt-5 max-w-xs leading-relaxed">
            A {branding.tagline.toLowerCase()} caring for families since {branding.established}.
          </p>
          <ul className="mt-6 flex gap-2">
            {socialLinks(socials).map(({ label, href, Icon }) => (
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
            {specialities.slice(0, FOOTER_SPECIALITY_COUNT).map((s) => (
              <li key={s.id}>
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
              <a href={links.directions} target="_blank" rel="noreferrer" className={linkCls}>
                {contact.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <span>
                <a href={links.call} className={linkCls}>
                  {contact.phone}
                </a>
                {', '}
                <a href={links.emergency} className={linkCls}>
                  {contact.emergencyPhone}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <a href={links.mail} className={cn(linkCls, 'break-all')}>
                {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-white/50" aria-hidden="true" />
              <span>OPD {hours.opd}</span>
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
          <p>© {branding.name}. All rights reserved.</p>
          <p>Information on this site is for general guidance and is not medical advice.</p>
        </div>
      </div>
    </footer>
  )
}
