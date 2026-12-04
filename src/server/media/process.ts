import 'server-only'
import { createHash } from 'node:crypto'
import path from 'node:path'
import sharp from 'sharp'
import {
  MEDIA_HASH_LENGTH,
  MEDIA_KEY_PREFIX,
  MEDIA_VARIANT_MIME,
  MEDIA_VARIANT_WIDTHS,
  MEDIA_WEBP_QUALITY,
} from '@/constants/media'
import { putObject } from '@/server/storage'
import type { MediaVariant } from '@/types/media'

type ProcessImageInput = { file: Uint8Array; originalName: string; mime: string; alt: string }

/**
 * Stores an original image plus its WebP width variants under a content-hashed folder and returns the `media` row
 * values. Shared by the seed script and (stage 5) the upload "finalise" action. EXIF is dropped by sharp's default.
 */
export async function processImage({ file, originalName, mime, alt }: ProcessImageInput) {
  const hash = createHash('sha256').update(file).digest('hex').slice(0, MEDIA_HASH_LENGTH)
  const folder = `${MEDIA_KEY_PREFIX}/${hash}`
  const key = `${folder}/original${path.extname(originalName).toLowerCase()}`

  const image = sharp(file)
  const { width, height } = await image.metadata()
  if (!width || !height) throw new Error(`Could not read the size of ${originalName}`)

  await putObject(key, file, mime)

  const widths = MEDIA_VARIANT_WIDTHS.filter((w) => w < width)
  const variants: MediaVariant[] = await Promise.all(
    [...widths, width].map(async (variantWidth) => {
      const variantKey = `${folder}/${variantWidth}.webp`
      const body = await image.clone().resize({ width: variantWidth }).webp({ quality: MEDIA_WEBP_QUALITY }).toBuffer()
      await putObject(variantKey, body, MEDIA_VARIANT_MIME)
      return { width: variantWidth, key: variantKey }
    }),
  )

  return { key, originalName, mime, width, height, bytes: file.byteLength, alt, variants }
}
