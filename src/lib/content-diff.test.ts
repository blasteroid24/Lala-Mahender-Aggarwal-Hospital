import { describe, expect, it } from 'vitest'
import { richTextFromParagraphs } from './rich-text'
import { diffSnapshots, flattenSnapshot } from './content-diff'

describe('flattenSnapshot', () => {
  it('flattens nested objects and arrays of objects', () => {
    expect(flattenSnapshot({ isActive: true, values: { ctas: [{ label: 'Call' }] } })).toEqual({
      isActive: 'true',
      'values.ctas.0.label': 'Call',
    })
  })

  it('joins lists of plain values and reads rich text as plain text', () => {
    expect(flattenSnapshot({ highlights: ['A', 'B'], description: richTextFromParagraphs('Hello') })).toEqual({
      highlights: 'A, B',
      description: 'Hello',
    })
  })
})

describe('diffSnapshots', () => {
  it('lists only the fields that changed', () => {
    expect(diffSnapshots({ title: 'Old', body: 'Same' }, { title: 'New', body: 'Same' })).toEqual([
      { path: ['title'], before: 'Old', after: 'New' },
    ])
  })

  it('reports an added list entry field by field', () => {
    expect(diffSnapshots({ ctas: [] }, { ctas: [{ label: 'Call' }] })).toEqual([
      { path: ['ctas', '0', 'label'], before: '', after: 'Call' },
    ])
  })
})
