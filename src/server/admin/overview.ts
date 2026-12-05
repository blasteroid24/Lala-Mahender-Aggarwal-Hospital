import 'server-only'
import { and, count, eq, isNull } from 'drizzle-orm'
import { features } from '@/config/features'
import { db } from '@/db'
import {
  aboutValues,
  facilities,
  faqs,
  heroSlides,
  media,
  milestones,
  qualityPoints,
  quickLinks,
  specialities,
  stats,
  testimonials,
} from '@/db/schema'
import type { ContentSummary } from '@/types/admin/overview'

const countRows = async (query: Promise<{ value: number }[]>) => (await query)[0]?.value ?? 0

/** Live numbers for the overview: what's on the website now, image alt-text coverage and the site switches. */
export async function getContentSummary(): Promise<ContentSummary> {
  const [
    slides,
    specialityCount,
    testimonialCount,
    faqCount,
    facilityCount,
    statCount,
    qualityCount,
    linkCount,
    valueCount,
    milestoneCount,
    images,
    imagesWithoutAlt,
  ] = await Promise.all([
    countRows(db.select({ value: count() }).from(heroSlides)),
    countRows(db.select({ value: count() }).from(specialities)),
    countRows(db.select({ value: count() }).from(testimonials)),
    countRows(db.select({ value: count() }).from(faqs)),
    countRows(db.select({ value: count() }).from(facilities)),
    countRows(db.select({ value: count() }).from(stats)),
    countRows(db.select({ value: count() }).from(qualityPoints)),
    countRows(db.select({ value: count() }).from(quickLinks)),
    countRows(db.select({ value: count() }).from(aboutValues)),
    countRows(db.select({ value: count() }).from(milestones)),
    countRows(db.select({ value: count() }).from(media).where(isNull(media.deletedAt))),
    countRows(
      db
        .select({ value: count() })
        .from(media)
        .where(and(isNull(media.deletedAt), eq(media.alt, ''))),
    ),
  ])
  const items = [
    slides,
    specialityCount,
    testimonialCount,
    faqCount,
    facilityCount,
    statCount,
    qualityCount,
    linkCount,
    valueCount,
    milestoneCount,
  ]
  return {
    liveItems: items.reduce((total, value) => total + value, 0),
    heroSlides: slides,
    specialities: specialityCount,
    testimonials: testimonialCount,
    faqs: faqCount,
    images,
    imagesWithAlt: images - imagesWithoutAlt,
    isBookingOn: features.showBooking,
    isDoctorsOn: features.showDoctors,
  }
}
