import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AboutIntroCard } from '@/components/admin/editors/AboutIntroCard'
import { FacilitiesEditor } from '@/components/admin/editors/FacilitiesEditor'
import { FaqsEditor } from '@/components/admin/editors/FaqsEditor'
import { HeroSlidesEditor } from '@/components/admin/editors/HeroSlidesEditor'
import { HomeHeadingCard } from '@/components/admin/editors/HomeHeadingCard'
import { IconCardEditor } from '@/components/admin/editors/IconCardEditor'
import { MilestonesEditor } from '@/components/admin/editors/MilestonesEditor'
import { PageIntroCard } from '@/components/admin/editors/PageIntroCard'
import { QuickLinksEditor } from '@/components/admin/editors/QuickLinksEditor'
import { SpecialitiesEditor } from '@/components/admin/editors/SpecialitiesEditor'
import { StatsEditor } from '@/components/admin/editors/StatsEditor'
import { TestimonialsEditor } from '@/components/admin/editors/TestimonialsEditor'
import { ABOUT_EDITOR, HOME_EDITOR } from '@/constants/admin/editors'
import { WEBSITE_COPY, websiteSectionHref } from '@/constants/admin/website'
import { AdminModule } from '@/enums/admin'
import { ContentEntity, SettingKey } from '@/enums/content'
import { AboutIntroPart, HomeHeadingPart } from '@/enums/editor'
import { PageSection, WebsitePage } from '@/enums/website'
import { moduleAccess } from '@/lib/permissions'
import { loadListItems, loadPreviews, loadSettingValue } from '@/server/admin/content/load'
import type { SectionEditorsProps } from '@/types/admin/website'

/** The editors of one page section, each shown only to people who may see its module. */
export async function SectionEditors({ page, section, admin }: SectionEditorsProps) {
  const access = (module: AdminModule) => moduleAccess(admin, module)
  const home = access(AdminModule.HomeSections)

  const heading = async (part: HomeHeadingPart) =>
    home.canView ? (
      <HomeHeadingCard headings={await loadSettingValue(SettingKey.HomeHeadings)} part={part} canEdit={home.canEdit} />
    ) : null

  if (page === WebsitePage.Home) {
    switch (section) {
      case PageSection.Banner: {
        const items = await loadListItems(ContentEntity.HeroSlide)
        return (
          <HeroSlidesEditor
            items={items}
            previews={await loadPreviews([items])}
            canEdit={access(AdminModule.HeroSlider).canEdit}
          />
        )
      }
      case PageSection.HelpCard:
        return <QuickLinksEditor items={await loadListItems(ContentEntity.QuickLink)} canEdit={home.canEdit} />
      case PageSection.Specialities:
        return (
          <>
            {await heading(HomeHeadingPart.Centres)}
            {access(AdminModule.Specialities).canView && (
              <section className="glass flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] p-5">
                <p className="max-w-md text-sm text-muted-foreground">{HOME_EDITOR.specialitiesNote}</p>
                <Button
                  className="rounded-full"
                  nativeButton={false}
                  render={<Link href={websiteSectionHref(WebsitePage.Specialities, PageSection.List)} />}
                >
                  {WEBSITE_COPY.specialitiesListLink} <ArrowRight aria-hidden />
                </Button>
              </section>
            )}
          </>
        )
      case PageSection.Numbers:
        return <StatsEditor items={await loadListItems(ContentEntity.Stat)} canEdit={home.canEdit} />
      case PageSection.Facilities: {
        const items = await loadListItems(ContentEntity.Facility)
        return (
          <>
            {await heading(HomeHeadingPart.Facilities)}
            <FacilitiesEditor items={items} previews={await loadPreviews([items])} canEdit={home.canEdit} />
          </>
        )
      }
      case PageSection.Quality:
        return (
          <>
            {await heading(HomeHeadingPart.Quality)}
            <IconCardEditor
              entity={ContentEntity.QualityPoint}
              title={HOME_EDITOR.quality.title}
              description={HOME_EDITOR.quality.description}
              items={await loadListItems(ContentEntity.QualityPoint)}
              canEdit={home.canEdit}
            />
          </>
        )
      case PageSection.PatientStories: {
        const stories = access(AdminModule.Testimonials)
        return (
          <>
            {await heading(HomeHeadingPart.Stories)}
            {stories.canView && (
              <TestimonialsEditor items={await loadListItems(ContentEntity.Testimonial)} canEdit={stories.canEdit} />
            )}
          </>
        )
      }
      case PageSection.Faqs: {
        const faqs = access(AdminModule.Faqs)
        return (
          <>
            {await heading(HomeHeadingPart.Faq)}
            {faqs.canView && <FaqsEditor items={await loadListItems(ContentEntity.Faq)} canEdit={faqs.canEdit} />}
          </>
        )
      }
    }
  }

  if (page === WebsitePage.About) {
    const about = access(AdminModule.AboutPage)
    const intro = await loadSettingValue(SettingKey.AboutIntro)
    switch (section) {
      case PageSection.Intro:
        return (
          <AboutIntroCard
            intro={intro}
            part={AboutIntroPart.Top}
            previews={await loadPreviews([], [intro])}
            canEdit={about.canEdit}
          />
        )
      case PageSection.Values:
        return (
          <>
            <AboutIntroCard intro={intro} part={AboutIntroPart.Values} previews={{}} canEdit={about.canEdit} />
            <IconCardEditor
              entity={ContentEntity.AboutValue}
              title={ABOUT_EDITOR.values.title}
              description={ABOUT_EDITOR.values.description}
              items={await loadListItems(ContentEntity.AboutValue)}
              canEdit={about.canEdit}
            />
          </>
        )
      case PageSection.Timeline:
        return (
          <>
            <AboutIntroCard intro={intro} part={AboutIntroPart.Journey} previews={{}} canEdit={about.canEdit} />
            <MilestonesEditor items={await loadListItems(ContentEntity.Milestone)} canEdit={about.canEdit} />
          </>
        )
    }
  }

  if (page === WebsitePage.Specialities) {
    const specialities = access(AdminModule.Specialities)
    switch (section) {
      case PageSection.Intro:
        return (
          <PageIntroCard
            settingKey={SettingKey.SpecialitiesHero}
            value={await loadSettingValue(SettingKey.SpecialitiesHero)}
            canEdit={specialities.canEdit}
          />
        )
      case PageSection.List:
        return (
          <SpecialitiesEditor items={await loadListItems(ContentEntity.Speciality)} canEdit={specialities.canEdit} />
        )
    }
  }

  if (page === WebsitePage.Contact && section === PageSection.Intro) {
    return (
      <PageIntroCard
        settingKey={SettingKey.ContactHero}
        value={await loadSettingValue(SettingKey.ContactHero)}
        canEdit={access(AdminModule.Contact).canEdit}
      />
    )
  }

  return null
}
