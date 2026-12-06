import Link from 'next/link'
import { ArrowLeft, ArrowRight, Phone, Siren } from 'lucide-react'
import { AppRoute } from '@/enums/routes'
import { btnNavy, container, headingCls, outlineBtn } from '@/constants/site'
import type { NotFoundPageProps } from '@/types/pages'
import { NOT_FOUND_CODE, NOT_FOUND_COPY, NOT_FOUND_LINKS } from '@/constants/not-found'
import { cn } from '@/lib/utils'

/** 404 page in the homepage (Assurance) style: clear message, a way home, popular pages, emergency number. */
export function NotFoundPage({ links, emergencyPhone }: NotFoundPageProps) {
  return (
    <section aria-labelledby="not-found-title" className="relative overflow-hidden bg-navy-50 py-16 md:py-24">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 font-montserrat text-[180px] leading-none font-bold text-navy-100 select-none md:-top-10 md:text-[320px]"
      >
        {NOT_FOUND_CODE}
      </p>

      <div className={cn(container, 'relative')}>
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.14em] text-navy-600 uppercase">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-coral-500" />
            {NOT_FOUND_CODE} · {NOT_FOUND_COPY.eyebrow}
          </p>
          <h1 id="not-found-title" className={cn(headingCls, 'mt-3 text-[32px] leading-tight md:text-[46px]')}>
            {NOT_FOUND_COPY.title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-navy-900/75 md:text-[17px]">
            {NOT_FOUND_COPY.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={AppRoute.Home} className={btnNavy}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              {NOT_FOUND_COPY.homeCta}
            </Link>
            <a href={links.call} className={cn(outlineBtn, 'bg-white py-3')}>
              <Phone className="size-4" aria-hidden="true" />
              {NOT_FOUND_COPY.callCta}
            </a>
          </div>
        </div>

        <h2 className={cn(headingCls, 'mt-14 text-lg md:mt-16')}>{NOT_FOUND_COPY.linksHeading}</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NOT_FOUND_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-5 transition-shadow duration-300 hover:shadow-lift"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-lg bg-navy-50 text-navy-700 ring-1 ring-navy-100">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span className={cn(headingCls, 'mt-4 flex items-center gap-1.5 text-[16px]')}>
                  {item.label}
                  <ArrowRight
                    className="size-4 text-navy-700 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-navy-900/70">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-navy-900/80">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-coral-600 text-white">
            <Siren className="size-4" aria-hidden="true" />
          </span>
          {NOT_FOUND_COPY.emergencyLead}
          <a href={links.emergency} className="font-semibold text-coral-700 underline-offset-4 hover:underline">
            {NOT_FOUND_COPY.emergencyCta} {emergencyPhone}
          </a>
        </p>
      </div>
    </section>
  )
}
