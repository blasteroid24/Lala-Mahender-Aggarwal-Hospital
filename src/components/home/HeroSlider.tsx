'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { Phone, Siren } from 'lucide-react'
import { hospital } from '@/data/site'
import { cn, srcSet } from '@/lib/utils'
import { HERO_SLIDE_INTERVAL_MS, HERO_SLIDER_LABELS, slideDotLabel, slidePositionLabel } from '@/constants/hero-slider'
import { SlideTone } from '@/enums/hero-slider'
import type { HeroSlide, SlideDotsProps } from '@/types/hero-slider'
import { btnCoral, btnNavy, callHref, container, emergencyHref, headingCls } from '@/constants/site'

/* Bottom padding leaves room for the slider controls and the overlapping help card. */
const slidePad = 'pt-12 pb-44 sm:pt-16 md:pb-36 lg:pt-20 lg:pb-48'

function SlideBanner() {
  return (
    <div className="relative h-full overflow-hidden bg-navy-800 md:min-h-[560px] lg:min-h-[600px]">
      {/* Phones: photo on top, copy below on navy. md+: full-bleed photo with copy on the left. */}
      <div className="relative h-[230px] sm:h-[320px] md:absolute md:inset-0 md:h-auto">
        <img
          src="/img/banner.webp"
          srcSet={`${srcSet('/img/banner.webp')}, /img/banner.webp 2000w`}
          sizes="100vw"
          width={2000}
          height={1091}
          fetchPriority="high"
          alt="A doctor in a warm conversation with a mother and her young daughter"
          className="size-full object-cover object-[85%_15%] md:object-[100%_0%]"
        />
        {/* Navy wash keeps the copy legible. Top-anchored image + this wash also hide the
            photo's bottom-right corner watermark (the help card covers it on desktop). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-800 from-5% via-navy-800/20 via-40% to-transparent md:bg-gradient-to-r md:from-navy-950/95 md:from-0% md:via-navy-800/75 md:via-50% md:to-navy-800/0 lg:from-navy-950/90 lg:via-navy-800/55"
        />
      </div>
      <div
        className={cn(
          container,
          'relative pt-2 pb-44 md:flex md:min-h-[inherit] md:items-center md:pt-16 md:pb-36 lg:pt-20 lg:pb-48',
        )}
      >
        <div className="max-w-xl text-white">
          <p className="animate-rise-in text-[13px] font-semibold tracking-[0.16em] text-white/80 uppercase">
            {hospital.tagline} · Since {hospital.established}
          </p>
          <h1
            className="mt-4 animate-rise-in font-montserrat text-[34px] leading-[1.12] font-semibold tracking-tight text-white sm:text-[44px] lg:text-[54px]"
            style={{ animationDelay: '80ms' }}
          >
            Care you can count on. Every single day.
          </h1>
          <p
            className="mt-5 max-w-lg animate-rise-in text-[16px] leading-relaxed text-white/85 md:text-[17px]"
            style={{ animationDelay: '160ms' }}
          >
            Experienced specialists, modern facilities and an emergency team that never closes — all under one roof,
            close to home.
          </p>
          <div className="mt-8 flex animate-rise-in flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <a href={callHref} className={cn(btnNavy, 'bg-white text-navy-700 hover:bg-navy-50')}>
              <Phone className="size-4" aria-hidden="true" />
              Call us
            </a>
            <a href={emergencyHref} className={btnCoral}>
              <Siren className="size-4" aria-hidden="true" />
              Emergency
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function SplitSlide({ bg, img, alt, children }: { bg: string; img: string; alt: string; children: ReactNode }) {
  return (
    <div className={cn('h-full md:min-h-[560px] lg:min-h-[600px]', bg)}>
      <div className={cn(container, slidePad, 'grid h-full items-center gap-8 md:grid-cols-2 lg:gap-14')}>
        <div className="max-w-xl">{children}</div>
        <img
          src={img}
          srcSet={srcSet(img)}
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 100vw"
          width={1024}
          height={1024}
          loading="lazy"
          alt={alt}
          className="hidden aspect-[4/3] w-full rounded-2xl object-cover shadow-lift sm:block"
        />
      </div>
    </div>
  )
}

const slides: HeroSlide[] = [
  { label: 'Care you can count on', tone: SlideTone.Dark, render: () => <SlideBanner /> },
  {
    label: 'Advanced technology',
    tone: SlideTone.Light,
    render: () => (
      <SplitSlide
        bg="bg-navy-50"
        img="/img/tech2.webp"
        alt="A technologist preparing a patient scan beside a 3T MRI machine"
      >
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy-600 uppercase">Technology</p>
        <h2 className={cn(headingCls, 'mt-4 text-[32px] leading-[1.15] sm:text-[40px] lg:text-[48px]')}>
          Advanced technology. Human attention.
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-navy-900/75 md:text-[17px]">
          3T MRI and 128-slice CT, a 24/7 cath lab and fully equipped ICUs — with specialists who take the time to
          explain every result.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#facilities" className={btnNavy}>
            Explore our facilities
          </a>
          <a
            href={callHref}
            className="inline-flex items-center gap-2 rounded-lg border border-navy-700 px-5 py-3 text-sm font-semibold text-navy-700 hover:bg-navy-700 hover:text-white"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call us
          </a>
        </div>
      </SplitSlide>
    ),
  },
  {
    label: '24 × 7 Emergency',
    tone: SlideTone.Light,
    render: () => (
      <SplitSlide
        bg="bg-white"
        img="/img/hero_friendly.webp"
        alt="A doctor smiling with a young girl and her mother in a clinic"
      >
        <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.16em] text-coral-600 uppercase">
          <Siren className="size-4" aria-hidden="true" />
          {hospital.hours.emergency}
        </p>
        <h2 className={cn(headingCls, 'mt-4 text-[32px] leading-[1.15] sm:text-[40px] lg:text-[46px]')}>
          24 × 7 Emergency & Trauma — <span className="text-coral-600">we’re ready when you need us most.</span>
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-navy-900/75 md:text-[17px]">
          Emergency physicians, an ICU and life-support ambulances on standby, every hour of every day.
        </p>
        <a
          href={emergencyHref}
          className="mt-8 inline-flex items-center gap-4 rounded-xl bg-coral-600 px-6 py-4 text-white transition-colors hover:bg-coral-700"
        >
          <Siren className="size-7" aria-hidden="true" />
          <span className="text-left leading-tight">
            <span className="block text-xs font-semibold tracking-wider uppercase opacity-90">Emergency helpline</span>
            <span className="block font-montserrat text-[22px] font-semibold sm:text-2xl">
              {hospital.emergencyPhone}
            </span>
          </span>
        </a>
      </SplitSlide>
    ),
  },
]

/** Three plain dots, centred under the slide. White on dark slides, navy on light ones. */
function SlideDots({ slides, activeIndex, onSelect }: SlideDotsProps) {
  const isOnDark = slides[activeIndex].tone === SlideTone.Dark
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center lg:bottom-28">
      <div
        role="group"
        aria-label={HERO_SLIDER_LABELS.dotsGroup}
        className="pointer-events-auto flex items-center gap-1"
      >
        {slides.map((slide, i) => {
          const isActive = i === activeIndex
          return (
            <button
              key={slide.label}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={slideDotLabel(i + 1, slide.label)}
              aria-current={isActive ? 'true' : undefined}
              className="group inline-flex size-6 items-center justify-center rounded-full"
            >
              <span
                className={cn(
                  'block size-2.5 rounded-full transition-[background-color,opacity] duration-300',
                  isOnDark ? 'bg-white shadow-[0_0_3px_rgb(0_0_0/0.45)]' : 'bg-navy-700',
                  isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-75',
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Auto-playing hero: every slide shows for HERO_SLIDE_INTERVAL_MS, with no pausing. */
export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = slides.length

  // Re-arms on every change, so picking a dot also restarts the 5s countdown
  useEffect(() => {
    const timer = window.setTimeout(() => setActiveIndex((i) => (i + 1) % total), HERO_SLIDE_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [activeIndex, total])

  return (
    <section
      aria-roledescription={HERO_SLIDER_LABELS.carouselRoleDescription}
      aria-label={HERO_SLIDER_LABELS.region}
      className="relative"
    >
      <div className="grid" aria-live="off">
        {slides.map((slide, i) => {
          const isActive = i === activeIndex
          return (
            <div
              key={slide.label}
              role="group"
              aria-roledescription={HERO_SLIDER_LABELS.slideRoleDescription}
              aria-label={slidePositionLabel(i + 1, total, slide.label)}
              aria-hidden={!isActive}
              inert={!isActive}
              className={cn(
                'transition-[opacity,visibility] duration-700 ease-out [grid-area:1/1] motion-reduce:transition-none',
                isActive ? 'visible z-[1] opacity-100' : 'invisible opacity-0',
              )}
            >
              {slide.render()}
            </div>
          )
        })}
      </div>

      <SlideDots slides={slides} activeIndex={activeIndex} onSelect={setActiveIndex} />
    </section>
  )
}
