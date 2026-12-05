import 'server-only'
import { createHash, randomUUID } from 'node:crypto'
import { and, desc, eq, inArray, isNotNull, isNull, lt } from 'drizzle-orm'
import sharp from 'sharp'
import { MEDIA_USAGE_LABELS } from '@/constants/admin/media'
import { MS_PER_DAY } from '@/constants/admin/format'
import {
  BRAND_ICON_BACKGROUND,
  BRAND_ICON_MIME,
  BRAND_ICON_PREFIX,
  BRAND_ICON_SIZES_PX,
  MEDIA_HASH_LENGTH,
  MEDIA_RESTORE_DAYS,
  MEDIA_UPLOAD_PREFIX,
} from '@/constants/media'
import { db } from '@/db'
import { facilities, heroSlides, media, specialities } from '@/db/schema'
import { websiteSectionHref } from '@/constants/admin/website'
import { AdminRoute } from '@/enums/admin'
import { PageSection, WebsitePage } from '@/enums/website'
import { SettingKey } from '@/enums/content'
import { readSetting } from '@/server/content/settings'
import { deleteObject, getObjectBytes, presignPut, publicUrl, putObject } from '@/server/storage'
import type { MediaPreview, MediaPreviewMap } from '@/types/admin/content'
import type { MediaLibraryItem, MediaUsage } from '@/types/admin/media'
import type { MediaRow } from '@/types/content'
import type { DbExecutor } from '@/types/db'

/** A small variant for thumbnails: the first one at least 480 px wide, or the largest there is. */
const THUMBNAIL_MIN_WIDTH_PX = 480

export function toPreview(row: Pick<MediaRow, 'id' | 'alt' | 'width' | 'height' | 'variants' | 'originalName'>) {
  const variant = row.variants.find((v) => v.width >= THUMBNAIL_MIN_WIDTH_PX) ?? row.variants.at(-1)
  return {
    id: row.id,
    src: variant ? publicUrl(variant.key) : '',
    alt: row.alt,
    width: row.width,
    height: row.height,
    name: row.originalName,
  } satisfies MediaPreview
}

/** Every place each image is used: list rows with an image column, plus image ids inside settings. */
export async function mediaUsage(): Promise<Map<string, MediaUsage[]>> {
  const [slides, facilityRows, specialityRows, branding, seo, about] = await Promise.all([
    db.select({ imageId: heroSlides.imageId, label: heroSlides.label }).from(heroSlides),
    db.select({ imageId: facilities.imageId, title: facilities.title }).from(facilities),
    db.select({ imageId: specialities.imageId, name: specialities.name }).from(specialities),
    readSetting(SettingKey.Branding),
    readSetting(SettingKey.Seo),
    readSetting(SettingKey.AboutIntro),
  ])
  const usage = new Map<string, MediaUsage[]>()
  const add = (id: string | null, label: string, href: string) => {
    if (id) usage.set(id, [...(usage.get(id) ?? []), { label, href }])
  }
  const slidesHref = websiteSectionHref(WebsitePage.Home, PageSection.Banner)
  const facilitiesHref = websiteSectionHref(WebsitePage.Home, PageSection.Facilities)
  const specialitiesHref = websiteSectionHref(WebsitePage.Specialities, PageSection.List)
  const aboutHref = websiteSectionHref(WebsitePage.About, PageSection.Intro)
  for (const slide of slides) add(slide.imageId, MEDIA_USAGE_LABELS.heroSlide(slide.label), slidesHref)
  for (const row of facilityRows) add(row.imageId, MEDIA_USAGE_LABELS.facility(row.title), facilitiesHref)
  for (const row of specialityRows) add(row.imageId, MEDIA_USAGE_LABELS.speciality(row.name), specialitiesHref)
  add(branding.logoImageId, MEDIA_USAGE_LABELS.logo, AdminRoute.HospitalDetails)
  add(seo.ogImageId, MEDIA_USAGE_LABELS.ogImage, AdminRoute.HospitalDetails)
  add(about.primaryImageId, MEDIA_USAGE_LABELS.aboutPrimary, aboutHref)
  add(about.secondaryImageId, MEDIA_USAGE_LABELS.aboutSecondary, aboutHref)
  return usage
}

/** The whole library (including the bin), newest first, with where each image is used. */
export async function listMediaLibrary(): Promise<MediaLibraryItem[]> {
  const [rows, usage] = await Promise.all([db.select().from(media).orderBy(desc(media.createdAt)), mediaUsage()])
  return rows.map((row) => ({
    ...toPreview(row),
    fullSrc: publicUrl(row.variants.at(-1)?.key ?? row.key),
    mime: row.mime,
    bytes: row.bytes,
    createdAt: row.createdAt.toISOString(),
    deletedAt: row.deletedAt?.toISOString() ?? null,
    usage: usage.get(row.id) ?? [],
  }))
}

/** Images the picker offers: everything not in the bin, newest first. */
export async function listPickerMedia(): Promise<MediaPreview[]> {
  const rows = await db.select().from(media).where(isNull(media.deletedAt)).orderBy(desc(media.createdAt))
  return rows.map(toPreview)
}

/** Previews of the given images (deleted ones included, so a form still shows what it points at). */
export async function mediaPreviews(ids: (string | null)[]): Promise<MediaPreviewMap> {
  const wanted = [...new Set(ids.filter((id): id is string => Boolean(id)))]
  if (!wanted.length) return {}
  const rows = await db.select().from(media).where(inArray(media.id, wanted))
  return Object.fromEntries(rows.map((row) => [row.id, toPreview(row)]))
}

/** Whether every given image exists and isn't in the bin. */
export async function imagesAreLive(executor: DbExecutor, ids: (string | null)[]): Promise<boolean> {
  const wanted = [...new Set(ids.filter((id): id is string => Boolean(id)))]
  if (!wanted.length) return true
  const rows = await executor
    .select({ id: media.id })
    .from(media)
    .where(and(inArray(media.id, wanted), isNull(media.deletedAt)))
  return rows.length === wanted.length
}

/** A fresh key under uploads/ and a presigned URL the browser PUTs the file to. */
export async function createUploadTarget(contentType: string, bytes: number) {
  const key = `${MEDIA_UPLOAD_PREFIX}/${randomUUID()}`
  return { key, url: await presignPut(key, contentType, bytes), contentType }
}

/** Deletes an image's stored files (original + variants) — after a replace, or when the bin is emptied. */
export async function deleteStoredFiles(row: Pick<MediaRow, 'key' | 'variants'>) {
  await Promise.all([row.key, ...row.variants.map((variant) => variant.key)].map((key) => deleteObject(key)))
}

/** Images in the bin for longer than 30 days are removed for good — rows and files. */
export async function purgeExpiredMedia() {
  const cutoff = new Date(Date.now() - MEDIA_RESTORE_DAYS * MS_PER_DAY)
  const expired = await db
    .select()
    .from(media)
    .where(and(isNotNull(media.deletedAt), lt(media.deletedAt, cutoff)))
  const usage = await mediaUsage()
  for (const row of expired) {
    // Version history may still point at it; a restored version then shows no image rather than failing
    if (usage.has(row.id)) continue
    await db.delete(media).where(eq(media.id, row.id))
    await deleteStoredFiles(row)
  }
}

/** Favicon and Apple touch icon generated from the logo's original file, stored next to each other. */
export async function generateBrandIcons(logo: Pick<MediaRow, 'key'>) {
  const source = await getObjectBytes(logo.key)
  const hash = createHash('sha256').update(source).digest('hex').slice(0, MEDIA_HASH_LENGTH)
  const folder = `${BRAND_ICON_PREFIX}/${hash}`
  const favicon = `${folder}/favicon-${BRAND_ICON_SIZES_PX.favicon}.png`
  const apple = `${folder}/apple-touch-icon-${BRAND_ICON_SIZES_PX.apple}.png`
  const [faviconPng, applePng] = await Promise.all([
    sharp(source).resize(BRAND_ICON_SIZES_PX.favicon, BRAND_ICON_SIZES_PX.favicon, { fit: 'cover' }).png().toBuffer(),
    sharp(source)
      .resize(BRAND_ICON_SIZES_PX.apple, BRAND_ICON_SIZES_PX.apple, { fit: 'cover' })
      .flatten({ background: BRAND_ICON_BACKGROUND })
      .png()
      .toBuffer(),
  ])
  await Promise.all([putObject(favicon, faviconPng, BRAND_ICON_MIME), putObject(apple, applePng, BRAND_ICON_MIME)])
  return { favicon, apple }
}
