import 'server-only'
import { and, asc, eq, isNull } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '@/db'
import { facilities, faqs, heroSlides, media, qualityPoints, quickLinks, stats, testimonials } from '@/db/schema'
import { CacheTag } from '@/enums/cache'
import { toImageAsset } from '@/server/media/resolve'
import type { Facility, Faq, HeroSlide, QualityPoint, QuickLink, Stat, Testimonial } from '@/types/content'

const liveImage = (imageId: typeof heroSlides.imageId | typeof facilities.imageId) =>
  and(eq(imageId, media.id), isNull(media.deletedAt))

export async function getHeroSlides(): Promise<HeroSlide[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.HeroSlides, CacheTag.Media)

  const rows = await db
    .select({ slide: heroSlides, image: media })
    .from(heroSlides)
    .leftJoin(media, liveImage(heroSlides.imageId))
    .where(eq(heroSlides.isActive, true))
    .orderBy(asc(heroSlides.position))
  return rows.map(({ slide, image }) => ({
    id: slide.id,
    variant: slide.variant,
    label: slide.label,
    eyebrow: slide.eyebrow,
    title: slide.title,
    titleAccent: slide.titleAccent,
    body: slide.body,
    ctas: slide.ctas,
    imageFocusX: slide.imageFocusX,
    imageFocusY: slide.imageFocusY,
    image: toImageAsset(image),
  }))
}

export async function getFacilities(): Promise<Facility[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Facilities, CacheTag.Media)

  const rows = await db
    .select({ facility: facilities, image: media })
    .from(facilities)
    .leftJoin(media, liveImage(facilities.imageId))
    .where(eq(facilities.isActive, true))
    .orderBy(asc(facilities.position))
  return rows.map(({ facility, image }) => ({
    id: facility.id,
    title: facility.title,
    description: facility.description,
    tag: facility.tag,
    image: toImageAsset(image),
  }))
}

export async function getQuickLinks(): Promise<QuickLink[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.QuickLinks)

  return db
    .select({
      id: quickLinks.id,
      label: quickLinks.label,
      description: quickLinks.description,
      action: quickLinks.action,
      href: quickLinks.href,
    })
    .from(quickLinks)
    .where(eq(quickLinks.isActive, true))
    .orderBy(asc(quickLinks.position))
}

export async function getStats(): Promise<Stat[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Stats)

  return db
    .select({ id: stats.id, value: stats.value, suffix: stats.suffix, label: stats.label })
    .from(stats)
    .where(eq(stats.isActive, true))
    .orderBy(asc(stats.position))
}

export async function getQualityPoints(): Promise<QualityPoint[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.QualityPoints)

  return db
    .select({
      id: qualityPoints.id,
      title: qualityPoints.title,
      description: qualityPoints.description,
      icon: qualityPoints.icon,
    })
    .from(qualityPoints)
    .where(eq(qualityPoints.isActive, true))
    .orderBy(asc(qualityPoints.position))
}

export async function getTestimonials(): Promise<Testimonial[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Testimonials)

  return db
    .select({ id: testimonials.id, name: testimonials.name, role: testimonials.role, quote: testimonials.quote })
    .from(testimonials)
    .where(eq(testimonials.isActive, true))
    .orderBy(asc(testimonials.position))
}

export async function getFaqs(): Promise<Faq[]> {
  'use cache'
  cacheLife('max')
  cacheTag(CacheTag.Faqs)

  return db
    .select({ id: faqs.id, question: faqs.question, answer: faqs.answer })
    .from(faqs)
    .where(eq(faqs.isActive, true))
    .orderBy(asc(faqs.position))
}
