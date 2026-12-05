'use server'

import 'server-only'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { forbidden, unauthorized } from 'next/navigation'
import { refresh } from 'next/cache'
import { ACTIVITY_SUMMARIES } from '@/constants/admin/activity'
import { ACTION_MESSAGES } from '@/constants/admin/auth'
import { MEDIA_MESSAGES } from '@/constants/admin/media'
import { MEDIA_MAX_BYTES, MEDIA_MIN_SIDE_PX } from '@/constants/media'
import { db } from '@/db'
import { media } from '@/db/schema'
import { AccessLevel, ActionStatus, ActivityAction, AdminModule } from '@/enums/admin'
import { CacheTag } from '@/enums/cache'
import { RateLimitScope } from '@/enums/rate-limit'
import { hasAccess } from '@/lib/permissions'
import { finaliseUploadSchema, mediaAltSchema, mediaIdSchema, requestUploadSchema } from '@/schemas/media'
import { logActivity } from '@/server/admin/activity'
import {
  createUploadTarget,
  deleteStoredFiles,
  listPickerMedia,
  mediaUsage,
  purgeExpiredMedia,
  toPreview,
} from '@/server/admin/media'
import { getCurrentAdmin, needsTwoFactorSetup, requireActionPermission } from '@/server/auth/session'
import { revalidateContent } from '@/server/content/revalidate'
import { processImage, sniffImage } from '@/server/media/process'
import { deleteObject, getObjectBytes, getObjectSize } from '@/server/storage'
import { withinRateLimit } from '@/server/rate-limit'
import type { ActionResult } from '@/types/admin/actions'
import type { CurrentAdmin } from '@/types/admin/auth'
import type {
  FinaliseUploadInput,
  MediaAltInput,
  MediaIdInput,
  PickerMediaResult,
  RequestUploadInput,
  UploadResult,
  UploadTargetResult,
} from '@/types/admin/media'

const ok = (message: string): ActionResult => ({ status: ActionStatus.Success, message })
const failure = (message: string): ActionResult => ({ status: ActionStatus.Error, message })

/**
 * Uploading from a section's image picker needs Edit on that section or on the media library — so an editor of the
 * hero slider can add a new slide photo without managing the whole library.
 */
async function requireUploader(module: AdminModule): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin()
  if (!admin) unauthorized()
  if (needsTwoFactorSetup(admin)) forbidden()
  if (!hasAccess(admin, AdminModule.Media, AccessLevel.Edit) && !hasAccess(admin, module, AccessLevel.Edit)) {
    forbidden()
  }
  return admin
}

/** Images for the picker: anyone who can edit a section with images may browse them. */
export async function getPickerMedia(input: AdminModule): Promise<PickerMediaResult> {
  await requireUploader(z.enum(AdminModule).parse(input))
  return { items: await listPickerMedia() }
}

export async function requestUpload(input: RequestUploadInput): Promise<UploadTargetResult> {
  const parsed = requestUploadSchema.safeParse(input)
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? MEDIA_MESSAGES.wrongType)
  const admin = await requireUploader(parsed.data.module)
  if (!(await withinRateLimit(RateLimitScope.Upload, admin.id))) return failure(ACTION_MESSAGES.tooMany)
  return {
    ...ok(MEDIA_MESSAGES.uploaded),
    target: await createUploadTarget(parsed.data.contentType, parsed.data.bytes),
  }
}

/** Reads the file the browser uploaded, checks what it really is, makes the WebP sizes and saves the image. */
export async function finaliseUpload(input: FinaliseUploadInput): Promise<UploadResult> {
  const parsed = finaliseUploadSchema.safeParse(input)
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed)
  const { key, originalName, alt, module, replaceId } = parsed.data
  const admin = replaceId
    ? await requireActionPermission(AdminModule.Media, AccessLevel.Edit)
    : await requireUploader(module)
  if (!(await withinRateLimit(RateLimitScope.Upload, admin.id))) return failure(ACTION_MESSAGES.tooMany)

  let file: Uint8Array
  try {
    // Check the size before downloading: the browser could have sent more than it said it would
    const size = await getObjectSize(key)
    if (size > MEDIA_MAX_BYTES) {
      await deleteObject(key)
      return failure(MEDIA_MESSAGES.tooBig)
    }
    file = await getObjectBytes(key)
  } catch {
    return failure(MEDIA_MESSAGES.uploadMissing)
  }
  try {
    const sniffed = await sniffImage(file)
    if (!sniffed) return failure(MEDIA_MESSAGES.wrongType)
    if (Math.min(sniffed.width, sniffed.height) < MEDIA_MIN_SIDE_PX) return failure(MEDIA_MESSAGES.tooSmall)
    const values = await processImage({ file, originalName, alt })
    return replaceId ? await replaceFile(admin, replaceId, values) : await addImage(admin, values)
  } finally {
    await deleteObject(key)
  }
}

type ProcessedImage = Awaited<ReturnType<typeof processImage>>

async function addImage(admin: CurrentAdmin, values: ProcessedImage): Promise<UploadResult> {
  // The same file uploaded twice has the same content-hashed key: reuse that image (and take it out of the bin)
  const [existing] = await db.select().from(media).where(eq(media.key, values.key))
  if (existing) {
    const [row] = await db.update(media).set({ deletedAt: null }).where(eq(media.id, existing.id)).returning()
    refresh()
    return { ...ok(MEDIA_MESSAGES.reused), media: toPreview(row) }
  }
  const row = await db.transaction(async (tx) => {
    const [inserted] = await tx
      .insert(media)
      .values({ ...values, uploadedBy: admin.id })
      .returning()
    await logActivity(tx, {
      userId: admin.id,
      scope: AdminModule.Media,
      action: ActivityAction.Uploaded,
      entityId: inserted.id,
      summary: ACTIVITY_SUMMARIES.mediaUploaded(values.originalName),
    })
    return inserted
  })
  refresh()
  return { ...ok(MEDIA_MESSAGES.uploaded), media: toPreview(row) }
}

/** New file, same image id: every place using it shows the new file (its URL changes, so caches are safe). */
async function replaceFile(admin: CurrentAdmin, id: string, values: ProcessedImage): Promise<UploadResult> {
  const [previous] = await db.select().from(media).where(eq(media.id, id))
  if (!previous) return failure(MEDIA_MESSAGES.notFound)
  const [taken] = await db.select({ id: media.id }).from(media).where(eq(media.key, values.key))
  if (taken && taken.id !== id) return failure(MEDIA_MESSAGES.reused)
  const { alt: _keepAlt, ...file } = values
  const row = await db.transaction(async (tx) => {
    const [updated] = await tx.update(media).set(file).where(eq(media.id, id)).returning()
    await logActivity(tx, {
      userId: admin.id,
      scope: AdminModule.Media,
      action: ActivityAction.Updated,
      entityId: id,
      summary: ACTIVITY_SUMMARIES.mediaReplaced(previous.originalName),
    })
    return updated
  })
  if (previous.key !== values.key) await deleteStoredFiles(previous)
  revalidateContent(CacheTag.Media)
  refresh()
  return { ...ok(MEDIA_MESSAGES.replaced), media: toPreview(row) }
}

export async function updateMediaAlt(input: MediaAltInput): Promise<ActionResult> {
  const admin = await requireActionPermission(AdminModule.Media, AccessLevel.Edit)
  const parsed = mediaAltSchema.safeParse(input)
  if (!parsed.success) return failure(parsed.error.issues[0]?.message ?? ACTION_MESSAGES.failed)
  const { id, alt } = parsed.data
  const updated = await db.transaction(async (tx) => {
    const [row] = await tx.update(media).set({ alt }).where(eq(media.id, id)).returning()
    if (!row) return null
    await logActivity(tx, {
      userId: admin.id,
      scope: AdminModule.Media,
      action: ActivityAction.Updated,
      entityId: id,
      summary: ACTIVITY_SUMMARIES.mediaEdited(row.originalName),
    })
    return row
  })
  if (!updated) return failure(MEDIA_MESSAGES.notFound)
  revalidateContent(CacheTag.Media)
  refresh()
  return ok(MEDIA_MESSAGES.altSaved)
}

/** Moves an unused image to the bin (D-011: blocked while in use; restorable for 30 days). */
export async function deleteMedia(input: MediaIdInput): Promise<ActionResult> {
  const admin = await requireActionPermission(AdminModule.Media, AccessLevel.Edit)
  const parsed = mediaIdSchema.safeParse(input)
  if (!parsed.success) return failure(MEDIA_MESSAGES.notFound)
  const { id } = parsed.data
  if ((await mediaUsage()).has(id)) return failure(MEDIA_MESSAGES.inUse)
  const deleted = await db.transaction(async (tx) => {
    const [row] = await tx.update(media).set({ deletedAt: new Date() }).where(eq(media.id, id)).returning()
    if (!row) return false
    await logActivity(tx, {
      userId: admin.id,
      scope: AdminModule.Media,
      action: ActivityAction.Deleted,
      entityId: id,
      summary: ACTIVITY_SUMMARIES.mediaDeleted(row.originalName),
    })
    return true
  })
  if (!deleted) return failure(MEDIA_MESSAGES.notFound)
  // No scheduler yet, so the bin is emptied of expired images whenever something is deleted
  await purgeExpiredMedia()
  refresh()
  return ok(MEDIA_MESSAGES.deleted)
}

export async function restoreMedia(input: MediaIdInput): Promise<ActionResult> {
  const admin = await requireActionPermission(AdminModule.Media, AccessLevel.Edit)
  const parsed = mediaIdSchema.safeParse(input)
  if (!parsed.success) return failure(MEDIA_MESSAGES.notFound)
  const { id } = parsed.data
  const restored = await db.transaction(async (tx) => {
    const [row] = await tx.update(media).set({ deletedAt: null }).where(eq(media.id, id)).returning()
    if (!row) return false
    await logActivity(tx, {
      userId: admin.id,
      scope: AdminModule.Media,
      action: ActivityAction.Restored,
      entityId: id,
      summary: ACTIVITY_SUMMARIES.mediaRestored(row.originalName),
    })
    return true
  })
  if (!restored) return failure(MEDIA_MESSAGES.notFound)
  revalidateContent(CacheTag.Media)
  refresh()
  return ok(MEDIA_MESSAGES.restored)
}
