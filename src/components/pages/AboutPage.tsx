import { AccentTitle } from '@/components/site/AccentTitle'
import { EditRegion } from '@/components/site/EditRegion'
import { EditTarget } from '@/enums/edit-target'
import { PageHero } from '@/components/site/PageHero'
import { AboutSection } from '@/enums/routes'
import { heroAccentCls, sectionAccentCls } from '@/constants/site'
import { Reveal } from '@/components/site/Reveal'
import { Counter } from '@/components/site/Counter'
import { SectionHeading } from '@/components/site/SectionHeading'
import { CONTENT_ICONS } from '@/constants/icons'
import type { AboutPageProps } from '@/types/pages'

export function AboutPage({ intro, stats, values, milestones, marks }: AboutPageProps) {
  const { primaryImage, secondaryImage } = intro
  return (
    <>
      <EditRegion marks={marks} target={EditTarget.AboutIntro}>
        <PageHero
          crumb="About us"
          title={<AccentTitle title={intro.hero.title} accent={intro.hero.accent} accentClassName={heroAccentCls} />}
          description={intro.hero.description}
        />
      </EditRegion>

      {/* Mission */}
      <EditRegion marks={marks} target={EditTarget.AboutIntro}>
        <section id={AboutSection.Mission} className="section bg-white">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              {primaryImage && (
                <div className="overflow-hidden rounded-[36px]">
                  <img
                    src={primaryImage.src}
                    srcSet={primaryImage.srcSet}
                    sizes="(min-width: 1024px) 400px, 50vw"
                    width={primaryImage.width}
                    height={primaryImage.height}
                    alt={primaryImage.alt}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover"
                  />
                </div>
              )}
              {secondaryImage && (
                <div className="absolute -right-4 -bottom-6 hidden w-56 overflow-hidden rounded-3xl border-[6px] border-white shadow-lift sm:block md:-right-8">
                  <img
                    src={secondaryImage.src}
                    srcSet={secondaryImage.srcSet}
                    sizes="(min-width: 1024px) 400px, 50vw"
                    width={secondaryImage.width}
                    height={secondaryImage.height}
                    alt={secondaryImage.alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <span className="eyebrow">
                <span className="size-1.5 rounded-full bg-brand-500" /> Our mission
              </span>
              <h2 className="mt-5 text-4xl leading-[1.1] md:text-5xl">
                {intro.missionTitle} <span className="serif-accent text-brand-600">{intro.missionAccent}</span>
              </h2>
              <p className="mt-6 text-lg text-ink-soft">{intro.missionBody}</p>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
                {stats.slice(0, 4).map((s) => (
                  <div key={s.id}>
                    <Counter
                      value={s.value}
                      suffix={s.suffix}
                      className="block font-heading text-4xl font-extrabold text-brand-700"
                    />
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </EditRegion>

      {/* Values */}
      <EditRegion marks={marks} target={EditTarget.AboutValues}>
        <section id={AboutSection.Values} className="section bg-canvas">
          <div className="container-x">
            <SectionHeading
              align="center"
              eyebrow={intro.values.eyebrow}
              title={
                <AccentTitle
                  title={intro.values.title}
                  accent={intro.values.accent}
                  accentClassName={sectionAccentCls}
                />
              }
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => {
                const Icon = CONTENT_ICONS[v.icon]
                return (
                  <Reveal
                    key={v.id}
                    delay={i * 0.06}
                    className="group rounded-[28px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 text-xl">{v.title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{v.description}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>
      </EditRegion>

      {/* Timeline */}
      <EditRegion marks={marks} target={EditTarget.AboutJourney}>
        <section id={AboutSection.Journey} className="section bg-white">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow={intro.journey.eyebrow}
                  title={
                    <AccentTitle
                      title={intro.journey.title}
                      accent={intro.journey.accent}
                      accentClassName={sectionAccentCls}
                    />
                  }
                />
              </div>
            </div>
            <div className="relative lg:col-span-8">
              <span
                className="absolute top-2 bottom-2 left-[27px] w-px bg-gradient-to-b from-brand-300 via-line to-transparent"
                aria-hidden="true"
              />
              {/* The line sits outside the list: an <ol> may only contain <li> */}
              <ol className="relative space-y-4">
                {milestones.map((m, i) => (
                  <li key={m.id}>
                    <Reveal delay={i * 0.05} className="relative flex gap-6">
                      <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-white bg-brand-600 font-heading text-xs font-bold text-white shadow-glow">
                        {m.year === 'Today' ? 'Now' : `'${m.year.slice(2)}`}
                      </span>
                      <div className="flex-1 rounded-3xl border border-line bg-white p-6 transition hover:shadow-soft">
                        <p className="font-heading text-2xl font-bold text-brand-700">{m.year}</p>
                        <p className="mt-1 text-ink-soft">{m.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </EditRegion>
    </>
  )
}
