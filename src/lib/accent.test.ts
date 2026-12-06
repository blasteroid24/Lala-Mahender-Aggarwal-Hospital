import { describe, expect, it } from 'vitest'
import { splitAccent } from './accent'

describe('splitAccent', () => {
  it('splits around the highlighted words', () => {
    expect(splitAccent('Healing with heart since 1994', 'heart')).toEqual({
      before: 'Healing with ',
      accent: 'heart',
      after: ' since 1994',
    })
  })
  it('uses the last occurrence', () => {
    expect(splitAccent('Care, and more care', 'care').before).toBe('Care, and more ')
  })
  it('leaves the heading whole when the words are missing or blank', () => {
    expect(splitAccent('Our core values', 'mission')).toEqual({ before: 'Our core values', accent: '', after: '' })
    expect(splitAccent('Our core values', '')).toEqual({ before: 'Our core values', accent: '', after: '' })
  })
})
