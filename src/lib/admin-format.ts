import { ADMIN_LOCALE, ADMIN_TIME_ZONE } from '@/constants/admin/format'

const dateTimeFormat = new Intl.DateTimeFormat(ADMIN_LOCALE, {
  timeZone: ADMIN_TIME_ZONE,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

/** "5 Dec 2026, 3:40 pm" — deterministic (fixed time zone), so it is safe to render on server and client. */
export function formatDateTime(iso: string): string {
  return dateTimeFormat.format(new Date(iso))
}

/** First letter of the first and last word: "Riya Malhotra" → "RM". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

/** "superadmin@hospital.in" → "s•••@hospital.in" — enough to recognise the address without publishing it. */
export function maskEmail(email: string): string {
  const [local = '', domain = ''] = email.split('@')
  return `${local.slice(0, 1)}•••@${domain}`
}

/** First value of a query-string parameter (Next gives an array when the key repeats). */
export function firstParam(value: string | string[] | undefined): string | null {
  const first = Array.isArray(value) ? value[0] : value
  return first || null
}
