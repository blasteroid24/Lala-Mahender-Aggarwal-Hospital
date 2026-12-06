import 'server-only'
import { createHash } from 'node:crypto'
import sharp from 'sharp'
import {
  MEDIA_FORMAT_EXTENSION,
  MEDIA_FORMAT_MIME,
  MEDIA_HASH_LENGTH,
  MEDIA_KEY_PREFIX,
  MEDIA_ORIGINAL_QUALITY,
  MEDIA_VARIANT_MIME,
  MEDIA_VARIANT_WIDTHS,
  MEDIA_WEBP_QUALITY,
} from '@/constants/media'
import { putObject } from '@/server/storage'
import { MediaFormat } from '@/enums/media'
import type { MediaVariant } from '@/types/media'

type ProcessImageInput = { file: Uint8Array; originalName: string; alt: string }

const isAcceptedFormat = (format: string): format is MediaFormat => Object.values<string>(MediaFormat).includes(format)

/** The real type of an image file (from its bytes, not its name), or null if it isn't one we accept. */
export async function sniffImage(file: Uint8Array) {
  try {
    const { format, width, height } = await sharp(file).metadata()
    if (!isAcceptedFormat(format) || !width || !height) return null
    return { format, mime: MEDIA_FORMAT_MIME[format], width, height }
  } catch {
    return null
  }
}

/**
 * Stores an original image plus its WebP width variants under a content-hashed folder and returns the `media` row
 * values. Shared by the seed script and the upload "finalise" action. The original is re-encoded once, which applies
 * the camera's rotation and drops EXIF (location, device) before anything is public.
 */
export async function processImage({ file, originalName, alt }: ProcessImageInput) {
  const sniffed = await sniffImage(file)
  if (!sniffed) throw new Error(`${originalName} is not a JPEG, PNG or WebP image`)
  const { format, mime } = sniffed
  const original = await sharp(file).rotate().toFormat(format, { quality: MEDIA_ORIGINAL_QUALITY }).toBuffer()

  const hash = createHash('sha256').update(original).digest('hex').slice(0, MEDIA_HASH_LENGTH)
  const folder = `${MEDIA_KEY_PREFIX}/${hash}`
  const key = `${folder}/original${MEDIA_FORMAT_EXTENSION[format]}`

  const image = sharp(original)
  const { width, height } = await image.metadata()
  if (!width || !height) throw new Error(`Could not read the size of ${originalName}`)

  await putObject(key, original, mime)

  const widths = MEDIA_VARIANT_WIDTHS.filter((w) => w < width)
  const variants: MediaVariant[] = await Promise.all(
    [...widths, width].map(async (variantWidth) => {
      const variantKey = `${folder}/${variantWidth}.webp`
      const body = await image.clone().resize({ width: variantWidth }).webp({ quality: MEDIA_WEBP_QUALITY }).toBuffer()
      await putObject(variantKey, body, MEDIA_VARIANT_MIME)
      return { width: variantWidth, key: variantKey }
    }),
  )

  return { key, originalName, mime, width, height, bytes: original.byteLength, alt, variants }
}
