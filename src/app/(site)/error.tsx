'use client'

import Link from 'next/link'
import { ArrowLeft, RotateCw } from 'lucide-react'
import { SITE_ERROR_COPY } from '@/constants/errors'
import { btnNavy, container, headingCls, outlineBtn } from '@/constants/site'
import { AppRoute } from '@/enums/routes'
import { errorDigest } from '@/lib/error-digest'
import { cn } from '@/lib/utils'
import type { ErrorPageProps } from '@/types/errors'

/** A page of the website failed to render: the header and footer stay, with a way to retry or go home. */
export default function SiteError({ error, retry }: ErrorPageProps) {
  const digest = errorDigest(error)
  return (
    <section aria-labelledby="site-error-title" className="bg-navy-50 py-16 md:py-24">
      <div className={cn(container, 'max-w-2xl')}>
        <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.14em] text-navy-600 uppercase">
          <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-coral-500" />
          {SITE_ERROR_COPY.eyebrow}
        </p>
        <h1 id="site-error-title" className={cn(headingCls, 'mt-3 text-[32px] leading-tight md:text-[46px]')}>
          {SITE_ERROR_COPY.title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-navy-900/75 md:text-[17px]">
          {SITE_ERROR_COPY.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={retry} className={btnNavy}>
            <RotateCw className="size-4" aria-hidden="true" />
            {SITE_ERROR_COPY.retry}
          </button>
          <Link href={AppRoute.Home} className={cn(outlineBtn, 'bg-white py-3')}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            {SITE_ERROR_COPY.home}
          </Link>
        </div>
        {digest && <p className="mt-8 text-xs text-navy-900/50">{SITE_ERROR_COPY.reference(digest)}</p>}
      </div>
    </section>
  )
}
