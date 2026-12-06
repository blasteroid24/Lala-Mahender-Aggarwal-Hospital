export type MediaVariant = { width: number; key: string }

/** An image resolved for rendering: absolute URLs plus intrinsic size. */
export type ImageAsset = {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
}
