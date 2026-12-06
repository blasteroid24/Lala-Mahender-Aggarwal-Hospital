import { describe, expect, it } from 'vitest'
import { formatIndianPhone, whatsappDigits } from './phone'

describe('formatIndianPhone', () => {
  it.each([
    ['9355265757', '+91 93552 65757'],
    ['+91 93552 65757', '+91 93552 65757'],
    ['+91-93552-65757', '+91 93552 65757'],
    ['919355265757', '+91 93552 65757'],
    ['09355265757', '+91 93552 65757'],
    ['0121 2345678', '+91 12123 45678'],
  ])('formats %s', (input, expected) => {
    expect(formatIndianPhone(input)).toBe(expected)
  })

  it.each(['', '12345', '+1 415 555 0100 22', 'phone'])('rejects %s', (input) => {
    expect(formatIndianPhone(input)).toBeNull()
  })
})

describe('whatsappDigits', () => {
  it('adds the country code', () => {
    expect(whatsappDigits('93552 65757')).toBe('919355265757')
    expect(whatsappDigits('919355265757')).toBe('919355265757')
  })

  it('rejects numbers that are too short', () => {
    expect(whatsappDigits('5757')).toBeNull()
  })
})
