import { describe, expect, it } from 'vitest'
import { SLUG_PATTERN } from '@/constants/content'
import { toSlug } from './slug'

describe('toSlug', () => {
  it('joins words with single hyphens', () => {
    expect(toSlug('  Heart & Vascular  Care ')).toBe('heart-vascular-care')
  })
  it('drops accents and punctuation', () => {
    expect(toSlug('Ear, Nose & Throat (ENT)')).toBe('ear-nose-throat-ent')
    expect(toSlug('Café Médical')).toBe('cafe-medical')
  })
  it('makes slugs the form accepts', () => {
    expect(toSlug('Obstetrics / Gynaecology 24x7')).toMatch(SLUG_PATTERN)
  })
})
