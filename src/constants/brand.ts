/** Brand assets in /public/brand, generated from the client's logo (public/logo.jpeg). */
export const BRAND_ASSETS = {
  emblem: '/brand/emblem.webp',
  favicon: '/brand/favicon-48.png',
  appleTouchIcon: '/brand/apple-touch-icon.png',
} as const

/** Intrinsic size of the emblem image, used for width/height attributes (prevents layout shift). */
export const LOGO_EMBLEM_SIZE_PX = 256
