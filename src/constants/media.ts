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
