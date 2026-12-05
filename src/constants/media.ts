import { MediaFormat } from '@/enums/media'

/** WebP widths generated for every upload (D-011). Widths larger than the original are skipped. */
export const MEDIA_VARIANT_WIDTHS = [160, 480, 768, 1280, 2000] as const

export const MEDIA_WEBP_QUALITY = 72

/** Keys are content-hashed, so a file at a given URL never changes. */
export const MEDIA_CACHE_CONTROL = 'public, max-age=31536000, immutable'

/** Folder for uploaded images inside the bucket. */
export const MEDIA_KEY_PREFIX = 'media'

/** Characters of the SHA-256 hash used in storage keys. */
export const MEDIA_HASH_LENGTH = 16

export const MEDIA_VARIANT_MIME = 'image/webp'

/** Presigned upload URLs stay valid this long. */
export const PRESIGN_EXPIRES_SECONDS = 300

/** What the media library accepts (D-011). SVG is not accepted: every image goes through the WebP pipeline. */
export const MEDIA_ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

/** MIME type of each accepted format (sharp's format names), used to check the real type of an upload. */
export const MEDIA_FORMAT_MIME: Record<MediaFormat, (typeof MEDIA_ACCEPTED_TYPES)[number]> = {
  [MediaFormat.Jpeg]: 'image/jpeg',
  [MediaFormat.Png]: 'image/png',
  [MediaFormat.Webp]: 'image/webp',
}

export const MEDIA_FORMAT_EXTENSION: Record<MediaFormat, string> = {
  [MediaFormat.Jpeg]: '.jpg',
  [MediaFormat.Png]: '.png',
  [MediaFormat.Webp]: '.webp',
}

export const MEDIA_MAX_BYTES = 10 * 1024 * 1024

/** Smallest side an upload may have, so variants don't look blurry. */
export const MEDIA_MIN_SIDE_PX = 160

/** Uploads land here first and are deleted once finalised. */
export const MEDIA_UPLOAD_PREFIX = 'uploads'

/** The original is re-encoded once (to drop EXIF and apply rotation) at this quality. */
export const MEDIA_ORIGINAL_QUALITY = 90

/** Soft-deleted images can be restored for this long (D-011). */
export const MEDIA_RESTORE_DAYS = 30

/** Icons generated from the Branding logo. */
export const BRAND_ICON_PREFIX = 'brand'
export const BRAND_ICON_SIZES_PX = { favicon: 48, apple: 180 } as const
export const BRAND_ICON_MIME = 'image/png'
/** Apple touch icons can't be transparent. */
export const BRAND_ICON_BACKGROUND = '#ffffff'
