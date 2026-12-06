import type { ReactNode } from 'react'
import { Siren } from 'lucide-react'
import { ActionLink } from '@/components/site/ActionLink'
import { HERO_EMERGENCY_BUTTON_LABEL } from '@/constants/hero-slider'
import { btnCoral, btnNavy, container, headingCls } from '@/constants/site'
import { HeroSlideVariant } from '@/enums/content'
import { actionHref } from '@/lib/contact'
import { cn } from '@/lib/utils'
import type { HeroSlideProps, SlideHeadingProps } from '@/types/hero-slider'
import type { HeroCta, HeroSlide } from '@/types/content'

/* Bottom padding leaves room for the slider controls and the overlapping help card. */
const slidePad = 'pt-12 pb-44 sm:pt-16 md:pb-36 lg:pt-20 lg:pb-48'

const bannerCtaCls = [cn(btnNavy, 'bg-white text-navy-700 hover:bg-navy-50'), btnCoral]
const featureCtaCls = [
  btnNavy,
  'inline-flex items-center gap-2 rounded-lg border border-navy-700 px-5 py-3 text-sm font-semibold text-navy-700 hover:bg-navy-700 hover:text-white',
]

function SlideCtas({ ctas, styles, context }: { ctas: HeroCta[]; styles: string[] } & Pick<HeroSlideProps, 'context'>) {
  if (!ctas.length) return null
  return ctas.map((cta, i) => (
    <ActionLink
      key={cta.label}
      action={cta.action}
      href={actionHref(cta.action, context.links, cta.href)}
      className={styles[i % styles.length]}
    >
      {cta.label}
    </ActionLink>
  ))
}

function Title({ title, accent }: { title: string; accent: string | null }) {
  if (!accent) return title
  return (
    <>
      {title} <span className="text-coral-600">{accent}</span>
    </>
  )
}

/** The homepage's h1 is the first slide's heading; the others are h2s. */
function SlideHeading({ isFirst, ...props }: SlideHeadingProps) {
  return isFirst ? <h1 {...props} /> : <h2 {...props} />
}

function BannerSlide({ slide, context, isFirst }: HeroSlideProps) {
  const { image } = slide
  return (
    <div className="relative h-full overflow-hidden bg-navy-800 md:min-h-[560px] lg:min-h-[600px]">
      {/* Phones: photo on top, copy below on navy. md+: full-bleed photo with copy on the left. */}
      <div className="relative h-[230px] sm:h-[320px] md:absolute md:inset-0 md:h-auto">
        {image && (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="100vw"
            width={image.width}
            height={image.height}
            fetchPriority={isFirst ? 'high' : undefined}
            loading={isFirst ? undefined : 'lazy'}
            alt={image.alt}
            style={focusStyle(slide)}
            className="size-full object-cover"
          />
        )}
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
            {slide.eyebrow ?? context.bannerEyebrow}
          </p>
          <SlideHeading
            isFirst={isFirst}
            className="mt-4 animate-rise-in font-montserrat text-[34px] leading-[1.12] font-semibold tracking-tight text-white sm:text-[44px] lg:text-[54px]"
            style={{ animationDelay: '80ms' }}
          >
            <Title title={slide.title} accent={slide.titleAccent} />
          </SlideHeading>
          <p
            className="mt-5 max-w-lg animate-rise-in text-[16px] leading-relaxed text-white/85 md:text-[17px]"
            style={{ animationDelay: '160ms' }}
          >
            {slide.body}
          </p>
          <div className="mt-8 flex animate-rise-in flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <SlideCtas ctas={slide.ctas} styles={bannerCtaCls} context={context} />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Keeps the editor's chosen focal point in view when the photo is cropped. */
const focusStyle = (slide: Pick<HeroSlide, 'imageFocusX' | 'imageFocusY'>) => ({
  objectPosition: `${slide.imageFocusX}% ${slide.imageFocusY}%`,
})

function SplitSlide({ slide, bg, children }: { slide: HeroSlide; bg: string; children: ReactNode }) {
  const { image } = slide
  return (
    <div className={cn('h-full md:min-h-[560px] lg:min-h-[600px]', bg)}>
      <div className={cn(container, slidePad, 'grid h-full items-center gap-8 md:grid-cols-2 lg:gap-14')}>
        <div className="max-w-xl">{children}</div>
        {image && (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 100vw"
            width={image.width}
            height={image.height}
            loading="lazy"
            alt={image.alt}
            style={focusStyle(slide)}
            className="hidden aspect-[4/3] w-full rounded-2xl object-cover shadow-lift sm:block"
          />
        )}
      </div>
    </div>
  )
}

function FeatureSlide({ slide, context, isFirst }: HeroSlideProps) {
  return (
    <SplitSlide bg="bg-navy-50" slide={slide}>
      {slide.eyebrow && (
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy-600 uppercase">{slide.eyebrow}</p>
      )}
      <SlideHeading
        isFirst={isFirst}
        className={cn(headingCls, 'mt-4 text-[32px] leading-[1.15] sm:text-[40px] lg:text-[48px]')}
      >
        <Title title={slide.title} accent={slide.titleAccent} />
      </SlideHeading>
      <p className="mt-5 text-[16px] leading-relaxed text-navy-900/75 md:text-[17px]">{slide.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <SlideCtas ctas={slide.ctas} styles={featureCtaCls} context={context} />
      </div>
    </SplitSlide>
  )
}

function EmergencySlide({ slide, context, isFirst }: HeroSlideProps) {
  return (
    <SplitSlide bg="bg-white" slide={slide}>
      <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.16em] text-coral-600 uppercase">
        <Siren className="size-4" aria-hidden="true" />
        {slide.eyebrow ?? context.emergencyEyebrow}
      </p>
      <SlideHeading
        isFirst={isFirst}
        className={cn(headingCls, 'mt-4 text-[32px] leading-[1.15] sm:text-[40px] lg:text-[46px]')}
      >
        <Title title={slide.title} accent={slide.titleAccent} />
      </SlideHeading>
      <p className="mt-5 text-[16px] leading-relaxed text-navy-900/75 md:text-[17px]">{slide.body}</p>
      <a
        href={context.links.emergency}
        className="mt-8 inline-flex items-center gap-4 rounded-xl bg-coral-600 px-6 py-4 text-white transition-colors hover:bg-coral-700"
      >
        <Siren className="size-7" aria-hidden="true" />
        <span className="text-left leading-tight">
          <span className="block text-xs font-semibold tracking-wider uppercase opacity-90">
            {HERO_EMERGENCY_BUTTON_LABEL}
          </span>
          <span className="block font-montserrat text-[22px] font-semibold sm:text-2xl">{context.emergencyPhone}</span>
        </span>
      </a>
    </SplitSlide>
  )
}

const SLIDE_LAYOUTS = {
  [HeroSlideVariant.Banner]: BannerSlide,
  [HeroSlideVariant.Feature]: FeatureSlide,
  [HeroSlideVariant.Emergency]: EmergencySlide,
}

/** Renders one hero slide in the layout its variant asks for. */
export function HeroSlideView(props: HeroSlideProps) {
  const Layout = SLIDE_LAYOUTS[props.slide.variant]
  return <Layout {...props} />
}
