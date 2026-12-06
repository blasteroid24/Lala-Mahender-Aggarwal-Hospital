import 'server-only'
import { publicUrl } from '@/server/storage'
import type { MediaRow } from '@/types/content'
import type { ImageAsset } from '@/types/media'

/** Turns a `media` row into URLs the browser can use: the largest variant as `src`, every variant in `srcSet`. */
export function toImageAsset(media: Pick<MediaRow, 'width' | 'height' | 'alt' | 'variants'> | null): ImageAsset | null {
  if (!media) return null
  const largest = media.variants.at(-1)
  if (!largest) return null
  return {
    src: publicUrl(largest.key),
    srcSet: media.variants.map((v) => `${publicUrl(v.key)} ${v.width}w`).join(', '),
    width: media.width,
    height: media.height,
    alt: media.alt,
  }
}
