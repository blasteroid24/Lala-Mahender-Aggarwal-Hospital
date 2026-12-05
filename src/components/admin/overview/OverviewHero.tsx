import Link from 'next/link'
import { ArrowUpRight, CircleHelp, MessageSquareQuote, Stethoscope, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressMeter } from '@/components/admin/ProgressMeter'
import { StatusPill } from '@/components/admin/StatusPill'
import { OVERVIEW_COPY } from '@/constants/admin/overview'
import { AdminRoute, StatusTone } from '@/enums/admin'
import { AppRoute } from '@/enums/routes'
import type { HeroStat, OverviewHeroProps } from '@/types/admin/overview'
import { HeroStatTile } from './HeroStatTile'

const PERCENT = 100
const { hero, stats } = OVERVIEW_COPY

/** The overview's main card: one headline, one big number, alt-text coverage, three section counts, actions. */
export function OverviewHero({ siteName, summary, canInvite }: OverviewHeroProps) {
  const altPercent = summary.images ? Math.round((summary.imagesWithAlt / summary.images) * PERCENT) : PERCENT
  const tiles: HeroStat[] = [
    { ...stats.specialities, value: summary.specialities, icon: Stethoscope },
    { ...stats.testimonials, value: summary.testimonials, icon: MessageSquareQuote },
    { ...stats.faqs, value: summary.faqs, icon: CircleHelp },
  ]

  return (
    <section
      aria-labelledby="overview-hero"
      className="glass glass-hero flex flex-col gap-7 rounded-[1.75rem] p-6 md:p-8"
    >
      <div className="flex flex-col-reverse gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">{hero.eyebrow(siteName)}</p>
          <h2 id="overview-hero" className="text-3xl font-bold md:text-4xl">
            {hero.headline} <span className="text-primary">{hero.headlineAccent}</span>
          </h2>
        </div>
        <ul className="flex flex-wrap gap-2">
          <li>
            <StatusPill tone={StatusTone.Success}>{hero.siteLive}</StatusPill>
          </li>
          <li>
            <StatusPill tone={summary.isBookingOn ? StatusTone.Info : StatusTone.Neutral}>
              {summary.isBookingOn ? hero.bookingOn : hero.bookingOff}
            </StatusPill>
          </li>
          <li>
            <StatusPill tone={summary.isDoctorsOn ? StatusTone.Info : StatusTone.Neutral}>
              {summary.isDoctorsOn ? hero.doctorsOn : hero.doctorsOff}
            </StatusPill>
          </li>
        </ul>
      </div>

      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-heading text-6xl leading-none font-bold tracking-tight tabular-nums md:text-7xl">
          {summary.liveItems}
        </span>
        <span className="text-2xl font-semibold text-muted-foreground md:text-3xl">{hero.unit}</span>
        <span className="text-sm text-muted-foreground">{hero.unitHint}</span>
      </p>

      <ProgressMeter
        label={hero.altText}
        valueLabel={hero.altTextValue(altPercent, summary.images)}
        percent={altPercent}
      />

      <ul className="grid gap-3 md:grid-cols-3">
        {tiles.map((tile) => (
          <li key={tile.label}>
            <HeroStatTile {...tile} />
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Button
          size="lg"
          nativeButton={false}
          className="rounded-full bg-navy-900 px-5 text-white hover:bg-navy-800 dark:bg-white dark:text-navy-950 dark:hover:bg-white/90"
          render={<a href={AppRoute.Home} target="_blank" rel="noreferrer" />}
        >
          {hero.viewSite} <ArrowUpRight aria-hidden />
        </Button>
        {canInvite && (
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            className="rounded-full px-5"
            render={<Link href={AdminRoute.Users} />}
          >
            <UserPlus aria-hidden /> {hero.invite}
          </Button>
        )}
      </div>
    </section>
  )
}
