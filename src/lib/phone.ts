import { INDIA_COUNTRY_CODE, INDIA_NATIONAL_NUMBER_LENGTH } from '@/constants/contact'

/** Digits of an Indian number without its country code or trunk 0, or null if it isn't one. */
function nationalDigits(input: string): string | null {
  let digits = input.replace(/\D/g, '')
  if (
    digits.length === INDIA_NATIONAL_NUMBER_LENGTH + INDIA_COUNTRY_CODE.length &&
    digits.startsWith(INDIA_COUNTRY_CODE)
  ) {
    digits = digits.slice(INDIA_COUNTRY_CODE.length)
  } else if (digits.length === INDIA_NATIONAL_NUMBER_LENGTH + 1 && digits.startsWith('0')) {
    digits = digits.slice(1)
  }
  return digits.length === INDIA_NATIONAL_NUMBER_LENGTH ? digits : null
}

/** "9355265757", "+91-93552 65757" or "093552 65757" → "+91 93552 65757"; null if it isn't a 10-digit number. */
export function formatIndianPhone(input: string): string | null {
  const digits = nationalDigits(input)
  if (!digits) return null
  const half = INDIA_NATIONAL_NUMBER_LENGTH / 2
  return `+${INDIA_COUNTRY_CODE} ${digits.slice(0, half)} ${digits.slice(half)}`
}

/** The digits wa.me needs: country code + number, e.g. "919355265757"; null if it isn't a 10-digit number. */
export function whatsappDigits(input: string): string | null {
  const digits = nationalDigits(input)
  return digits ? `${INDIA_COUNTRY_CODE}${digits}` : null
}
