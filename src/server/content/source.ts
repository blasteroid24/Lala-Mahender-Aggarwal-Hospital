import 'server-only'
import { SettingKey } from '@/enums/content'
import { bannerEyebrow } from '@/constants/hero-slider'
import { contactLinks } from '@/lib/contact'
import { getAboutValues, getMilestones } from '@/server/content/about'
import {
  getFacilities,
  getFaqs,
  getHeroSlides,
  getQualityPoints,
  getQuickLinks,
  getStats,
  getTestimonials,
} from '@/server/content/home'
import { getImages, pickImage } from '@/server/content/media'
import { getSetting } from '@/server/content/settings'
import { getSpecialities } from '@/server/content/specialities'
import type { AboutIntro } from '@/types/content'
import type { ContentSource } from '@/types/content-source'
import type { SiteSettings } from '@/types/settings'

/** The website: every read cached and tagged, refreshed by publishing. */
export const liveSource: ContentSource = {
  setting: getSetting,
  images: getImages,
  heroSlides: getHeroSlides,
  quickLinks: getQuickLinks,
  stats: getStats,
  facilities: getFacilities,
  qualityPoints: getQualityPoints,
  testimonials: getTestimonials,
  faqs: getFaqs,
  specialities: getSpecialities,
  aboutValues: getAboutValues,
  milestones: getMilestones,
}

// ——— What each page needs, from either source ———

/** Branding, contact, hours and socials — what the header, footer and contact blocks need. */
export async function loadSiteSettings(source: ContentSource): Promise<SiteSettings> {
  const [branding, contact, hours, socials] = await Promise.all([
    source.setting(SettingKey.Branding),
    source.setting(SettingKey.Contact),
    source.setting(SettingKey.Hours),
    source.setting(SettingKey.Socials),
  ])
  const logo = pickImage(await source.images([branding.logoImageId]), branding.logoImageId)
  return { branding, contact, hours, socials, logoSrc: logo?.src ?? null }
}

export async function loadAboutIntro(source: ContentSource): Promise<AboutIntro> {
  const { primaryImageId, secondaryImageId, ...copy } = await source.setting(SettingKey.AboutIntro)
  const images = await source.images([primaryImageId, secondaryImageId])
  return {
    ...copy,
    primaryImage: pickImage(images, primaryImageId),
    secondaryImage: pickImage(images, secondaryImageId),
  }
}

/** The header and footer around every page. */
export async function loadChrome(source: ContentSource) {
  const [settings, specialities] = await Promise.all([loadSiteSettings(source), source.specialities()])
  return { settings, specialities, links: contactLinks(settings.contact) }
}

export async function loadHomePage(source: ContentSource) {
  const [settings, headings, slides, quickLinks, specialities, stats, facilities, qualityPoints, testimonials, faqs] =
    await Promise.all([
      loadSiteSettings(source),
      source.setting(SettingKey.HomeHeadings),
      source.heroSlides(),
      source.quickLinks(),
      source.specialities(),
      source.stats(),
      source.facilities(),
      source.qualityPoints(),
      source.testimonials(),
      source.faqs(),
    ])
  const { branding, contact, hours } = settings
  return {
    settings,
    links: contactLinks(contact),
    headings,
    slides,
    heroContext: {
      links: contactLinks(contact),
      emergencyPhone: contact.emergencyPhone,
      bannerEyebrow: bannerEyebrow(branding.tagline, branding.established),
      emergencyEyebrow: hours.emergency,
    },
    quickLinks,
    specialities,
    stats,
    facilities,
    qualityPoints,
    testimonials,
    faqs,
  }
}

export async function loadAboutPage(source: ContentSource) {
  const [intro, stats, values, milestones] = await Promise.all([
    loadAboutIntro(source),
    source.stats(),
    source.aboutValues(),
    source.milestones(),
  ])
  return { intro, stats, values, milestones }
}

export async function loadSpecialitiesPage(source: ContentSource) {
  const [specialities, contact, hero] = await Promise.all([
    source.specialities(),
    source.setting(SettingKey.Contact),
    source.setting(SettingKey.SpecialitiesHero),
  ])
  return { specialities, whatsapp: contact.whatsapp, hero }
}

export async function loadContactPage(source: ContentSource) {
  const [{ contact, hours }, hero] = await Promise.all([
    loadSiteSettings(source),
    source.setting(SettingKey.ContactHero),
  ])
  return { contact, hours, links: contactLinks(contact), hero }
}
