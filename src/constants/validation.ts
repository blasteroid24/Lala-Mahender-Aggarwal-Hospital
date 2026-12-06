/** Error messages for content fields, shared by admin forms and server actions. */
export const CONTENT_MESSAGES = {
  required: 'This can’t be empty.',
  tooLong: (max: number) => `Keep it under ${max} characters.`,
  url: 'Enter a full web address starting with https://',
  socialUrl: 'Enter the full profile address, or leave it blank to hide the icon.',
  email: 'Enter a valid email address.',
  phone: 'Enter a 10-digit Indian number, e.g. 98765 43210.',
  year: 'Enter a year, e.g. 1994.',
  wholeNumber: 'Enter a whole number.',
  slug: 'Use lower-case letters, numbers and hyphens, e.g. heart-care.',
  path: 'Enter a page on this site starting with /, e.g. /about.',
  linkHref: 'Links must start with https://, mailto:, tel: or /.',
  nestedList: 'Lists can’t be nested — keep each point on one level.',
  tooMany: (max: number) => `Add at most ${max}.`,
  minActiveSlides: 'Keep at least one slide visible.',
} as const
