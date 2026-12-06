import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AboutIntroCard } from '@/components/admin/editors/AboutIntroCard'
import { FacilitiesEditor } from '@/components/admin/editors/FacilitiesEditor'
import { FaqsEditor } from '@/components/admin/editors/FaqsEditor'
import { HeroSlidesEditor } from '@/components/admin/editors/HeroSlidesEditor'
import {
  BrandingCard,
  ContactCard,
  HoursCard,
  SeoCard,
  SocialsCard,
} from '@/components/admin/editors/HospitalDetailCards'
import { HomeHeadingCard } from '@/components/admin/editors/HomeHeadingCard'
import { IconCardEditor } from '@/components/admin/editors/IconCardEditor'
import { MilestonesEditor } from '@/components/admin/editors/MilestonesEditor'
import { PageIntroCard } from '@/components/admin/editors/PageIntroCard'
import { QuickLinksEditor } from '@/components/admin/editors/QuickLinksEditor'
import { SpecialitiesEditor } from '@/components/admin/editors/SpecialitiesEditor'
import { StatsEditor } from '@/components/admin/editors/StatsEditor'
import { TestimonialsEditor } from '@/components/admin/editors/TestimonialsEditor'
import { ABOUT_EDITOR, HOME_EDITOR } from '@/constants/admin/editors'
import { VISUAL_EDITOR_COPY, editorHref } from '@/constants/admin/visual-editor'
import { AdminModule } from '@/enums/admin'
import { ContentEntity, SettingKey } from '@/enums/content'
import { EditTarget } from '@/enums/edit-target'
import { AboutIntroPart, HomeHeadingPart } from '@/enums/editor'
import { WebsitePage } from '@/enums/website'
import { moduleAccess } from '@/lib/permissions'
import { loadListWithDrafts, loadSettingWithDraft } from '@/server/admin/content/drafts'
import { loadPreviews } from '@/server/admin/content/load'
import type { CurrentAdmin } from '@/types/admin/auth'

/**
 * The editors for one clickable part of the website, filled with the drafted values (what the preview shows).
 * Each card checks the user's access to its own section; saving makes a draft (`useContentActions`).
 */
export async function TargetEditors({ target, admin }: { target: EditTarget; admin: CurrentAdmin }) {
  const access = (module: AdminModule) => moduleAccess(admin, module)
  const home = access(AdminModule.HomeSections)
  const contact = access(AdminModule.Contact)
  const branding = access(AdminModule.Branding)
  const about = access(AdminModule.AboutPage)
  const specialities = access(AdminModule.Specialities)

  const heading = async (part: HomeHeadingPart) =>
    home.canView ? (
      <HomeHeadingCard
        headings={await loadSettingWithDraft(SettingKey.HomeHeadings)}
        part={part}
        canEdit={home.canEdit}
      />
    ) : null

  const contactCards = async (withSocials: boolean) =>
    contact.canView ? (
      <>
        <ContactCard value={await loadSettingWithDraft(SettingKey.Contact)} canEdit={contact.canEdit} isMain />
        <HoursCard value={await loadSettingWithDraft(SettingKey.Hours)} canEdit={contact.canEdit} />
        {withSocials && (
          <SocialsCard value={await loadSettingWithDraft(SettingKey.Socials)} canEdit={contact.canEdit} />
        )}
      </>
    ) : null

  switch (target) {
    case EditTarget.Header: {
      if (!branding.canView) return null
      const value = await loadSettingWithDraft(SettingKey.Branding)
      return <BrandingCard value={value} previews={await loadPreviews([], [value])} canEdit={branding.canEdit} isMain />
    }
    case EditTarget.Footer:
      return contactCards(true)
    case EditTarget.HomeContact:
    case EditTarget.ContactDetails:
      return contactCards(false)
    case EditTarget.PageSettings: {
      if (!branding.canView) return null
      const value = await loadSettingWithDraft(SettingKey.Seo)
      return <SeoCard value={value} previews={await loadPreviews([], [value])} canEdit={branding.canEdit} isMain />
    }
    case EditTarget.HomeBanner: {
      const slides = access(AdminModule.HeroSlider)
      if (!slides.canView) return null
      const items = await loadListWithDrafts(ContentEntity.HeroSlide)
      return <HeroSlidesEditor items={items} previews={await loadPreviews([items])} canEdit={slides.canEdit} />
    }
    case EditTarget.HomeHelp:
      return home.canView ? (
        <QuickLinksEditor items={await loadListWithDrafts(ContentEntity.QuickLink)} canEdit={home.canEdit} />
      ) : null
    case EditTarget.HomeCentres:
      return (
        <>
          {await heading(HomeHeadingPart.Centres)}
          {specialities.canView && (
            <section className="glass flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] p-5">
              <p className="max-w-md text-sm text-muted-foreground">{HOME_EDITOR.specialitiesNote}</p>
              <Button
                className="rounded-full"
                nativeButton={false}
                render={
                  <Link href={editorHref(WebsitePage.Specialities, EditTarget.SpecialitiesList)} scroll={false} />
                }
              >
                {VISUAL_EDITOR_COPY.specialitiesLink} <ArrowRight aria-hidden />
              </Button>
            </section>
          )}
        </>
      )
    case EditTarget.HomeNumbers:
      return home.canView ? (
        <StatsEditor items={await loadListWithDrafts(ContentEntity.Stat)} canEdit={home.canEdit} />
      ) : null
    case EditTarget.HomeFacilities: {
      if (!home.canView) return null
      const items = await loadListWithDrafts(ContentEntity.Facility)
      return (
        <>
          {await heading(HomeHeadingPart.Facilities)}
          <FacilitiesEditor items={items} previews={await loadPreviews([items])} canEdit={home.canEdit} />
        </>
      )
    }
    case EditTarget.HomeQuality:
      return home.canView ? (
        <>
          {await heading(HomeHeadingPart.Quality)}
          <IconCardEditor
            entity={ContentEntity.QualityPoint}
            title={HOME_EDITOR.quality.title}
            description={HOME_EDITOR.quality.description}
            items={await loadListWithDrafts(ContentEntity.QualityPoint)}
            canEdit={home.canEdit}
          />
        </>
      ) : null
    case EditTarget.HomeStories: {
      const stories = access(AdminModule.Testimonials)
      return (
        <>
          {await heading(HomeHeadingPart.Stories)}
          {stories.canView && (
            <TestimonialsEditor items={await loadListWithDrafts(ContentEntity.Testimonial)} canEdit={stories.canEdit} />
          )}
        </>
      )
    }
    case EditTarget.HomeFaq: {
      const faqs = access(AdminModule.Faqs)
      return (
        <>
          {await heading(HomeHeadingPart.Faq)}
          {faqs.canView && <FaqsEditor items={await loadListWithDrafts(ContentEntity.Faq)} canEdit={faqs.canEdit} />}
        </>
      )
    }
    case EditTarget.AboutIntro: {
      if (!about.canView) return null
      const intro = await loadSettingWithDraft(SettingKey.AboutIntro)
      return (
        <AboutIntroCard
          intro={intro}
          part={AboutIntroPart.Top}
          previews={await loadPreviews([], [intro])}
          canEdit={about.canEdit}
        />
      )
    }
    case EditTarget.AboutValues:
      return about.canView ? (
        <>
          <AboutIntroCard
            intro={await loadSettingWithDraft(SettingKey.AboutIntro)}
            part={AboutIntroPart.Values}
            previews={{}}
            canEdit={about.canEdit}
          />
          <IconCardEditor
            entity={ContentEntity.AboutValue}
            title={ABOUT_EDITOR.values.title}
            description={ABOUT_EDITOR.values.description}
            items={await loadListWithDrafts(ContentEntity.AboutValue)}
            canEdit={about.canEdit}
          />
        </>
      ) : null
    case EditTarget.AboutJourney:
      return about.canView ? (
        <>
          <AboutIntroCard
            intro={await loadSettingWithDraft(SettingKey.AboutIntro)}
            part={AboutIntroPart.Journey}
            previews={{}}
            canEdit={about.canEdit}
          />
          <MilestonesEditor items={await loadListWithDrafts(ContentEntity.Milestone)} canEdit={about.canEdit} />
        </>
      ) : null
    case EditTarget.SpecialitiesIntro:
      return specialities.canView ? (
        <PageIntroCard
          settingKey={SettingKey.SpecialitiesHero}
          value={await loadSettingWithDraft(SettingKey.SpecialitiesHero)}
          canEdit={specialities.canEdit}
        />
      ) : null
    case EditTarget.SpecialitiesList:
      return specialities.canView ? (
        <SpecialitiesEditor items={await loadListWithDrafts(ContentEntity.Speciality)} canEdit={specialities.canEdit} />
      ) : null
    case EditTarget.ContactIntro:
      return contact.canView ? (
        <PageIntroCard
          settingKey={SettingKey.ContactHero}
          value={await loadSettingWithDraft(SettingKey.ContactHero)}
          canEdit={contact.canEdit}
        />
      ) : null
  }
}
