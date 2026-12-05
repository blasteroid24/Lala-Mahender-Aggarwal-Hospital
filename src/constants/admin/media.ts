import { MEDIA_MAX_BYTES, MEDIA_MIN_SIDE_PX, MEDIA_RESTORE_DAYS } from '@/constants/media'
import { MediaFilter } from '@/enums/media'

const BYTES_PER_MB = 1024 * 1024

export const MEDIA_MESSAGES = {
  wrongType: 'Use a JPEG, PNG or WebP image.',
  tooBig: `Images can be up to ${MEDIA_MAX_BYTES / BYTES_PER_MB} MB.`,
  tooSmall: `Use an image at least ${MEDIA_MIN_SIDE_PX} pixels wide and tall.`,
  uploadMissing: 'The upload didn’t finish. Try again.',
  uploadFailed: 'Upload failed. Check your connection and try again.',
  uploaded: 'Image uploaded.',
  reused: 'This image is already in the library — using that one.',
  replaced: 'File replaced — the website now shows the new image.',
  altSaved: 'Alt text saved.',
  deleted: `Moved to the bin. You can restore it for ${MEDIA_RESTORE_DAYS} days.`,
  restored: 'Image restored.',
  inUse: 'This image is still used on the website. Replace it there first.',
  notFound: 'That image no longer exists.',
} as const

/** Where an image is used, as listed on its card. */
export const MEDIA_USAGE_LABELS = {
  heroSlide: (label: string) => `Hero slide “${label}”`,
  facility: (title: string) => `Facility “${title}”`,
  speciality: (name: string) => `Speciality “${name}”`,
  logo: 'Logo',
  ogImage: 'Social sharing image',
  aboutPrimary: 'About page — main photo',
  aboutSecondary: 'About page — small photo',
  draft: (label: string) => `Unpublished change: ${label}`,
} as const

export const MEDIA_FILTER_LABELS: Record<MediaFilter, string> = {
  [MediaFilter.All]: 'All images',
  [MediaFilter.Unused]: 'Not used',
  [MediaFilter.MissingAlt]: 'Missing alt text',
  [MediaFilter.Deleted]: 'Bin',
}

export const MEDIA_COPY = {
  search: 'Search by name or alt text…',
  upload: 'Upload images',
  dropHere: 'Drop images here or click to choose',
  dropHint: `JPEG, PNG or WebP, up to ${MEDIA_MAX_BYTES / BYTES_PER_MB} MB each.`,
  uploading: (name: string) => `Uploading ${name}…`,
  altLabel: 'Alt text',
  altHint: 'Describe the picture for people who can’t see it, e.g. “A nurse checking a patient’s blood pressure”.',
  altPlaceholder: 'What does the picture show?',
  uploadSubmit: 'Upload',
  replace: 'Replace file',
  replaceHint: 'The new file shows everywhere this image is used.',
  delete: 'Delete',
  restore: 'Restore',
  saveAlt: 'Save alt text',
  usedIn: 'Used in',
  notUsed: 'Not used on the website',
  details: 'Image details',
  size: (width: number, height: number) => `${width} × ${height} px`,
  megabytes: (bytes: number) => `${(bytes / BYTES_PER_MB).toFixed(1)} MB`,
  uploadedOn: 'Uploaded',
  deletedOn: 'Deleted',
  count: (shown: number, total: number) => (shown === total ? `${total} images` : `${shown} of ${total} images`),
  empty: { title: 'No images yet', description: 'Upload photos to use them on the website.' },
  noMatches: { title: 'No images match', description: 'Try another search or filter.' },
  deleteConfirm: {
    title: 'Delete this image?',
    description: `It moves to the bin and can be restored for ${MEDIA_RESTORE_DAYS} days.`,
    confirm: 'Delete image',
  },
  missingAlt: 'Missing alt text',
  title: 'Media library',
  description:
    'Every photo the website can use. Images in use can’t be deleted — replace them where they’re used first.',
  filters: 'Show',
  /** Read before an image's name on its tile ("Open logo.jpeg"); the visible text stays just the name. */
  openPrefix: 'Open',
  inBin: 'In the bin',
  readOnly: 'You can view images but not change them.',
  inUseNote: 'In use on the website, so it can’t be deleted.',
} as const

/** Element ids of the media screens' fields. */
export const MEDIA_FORM_IDS = {
  search: 'media-search',
  detailAlt: 'media-detail-alt',
  pickerSearch: 'media-picker-search',
} as const
