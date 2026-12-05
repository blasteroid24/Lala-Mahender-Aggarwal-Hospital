import { describe, expect, it } from 'vitest'
import { DraftOp } from '@/enums/content'
import type { DraftLike } from '@/types/admin/drafts'
import {
  applyListDrafts,
  applySettingDraft,
  draftImageIds,
  hasConflict,
  itemDraftIsNoop,
  mergeOrder,
  publishOrder,
  sameJson,
} from './drafts'

type Values = { title: string }
const item = (id: string, title: string, isActive = true) => ({ id, isActive, values: { title } })
const live = [item('a', 'A'), item('b', 'B'), item('c', 'C', false)]
const save = (entityId: string, payload: object, base: unknown = {}): DraftLike => ({
  entityId,
  op: DraftOp.Save,
  payload,
  base,
})
const titles = (drafts: DraftLike[]) => applyListDrafts<Values>(live, drafts).map((row) => row.values.title)

describe('applyListDrafts', () => {
  it('returns the live list unchanged without drafts', () => {
    const result = applyListDrafts<Values>(live, [])
    expect(result.map((row) => row.id)).toEqual(['a', 'b', 'c'])
    expect(result.every((row) => row.draft === null && !row.isNew)).toBe(true)
  })

  it('applies new values and keeps the live visibility', () => {
    const [first] = applyListDrafts<Values>(live, [save('a', { values: { title: 'A2' } })])
    expect(first).toMatchObject({ id: 'a', isActive: true, values: { title: 'A2' }, draft: DraftOp.Save })
  })

  it('applies a visibility change and keeps the live values', () => {
    const result = applyListDrafts<Values>(live, [save('c', { isActive: true })])
    expect(result[2]).toMatchObject({ isActive: true, values: { title: 'C' }, draft: DraftOp.Save })
  })

  it('adds new items at the end, visible unless the draft hides them', () => {
    const result = applyListDrafts<Values>(live, [
      save('n1', { values: { title: 'New' } }, null),
      save('n2', { values: { title: 'Hidden' }, isActive: false }, null),
    ])
    expect(result.map((row) => [row.id, row.isActive, row.isNew])).toEqual([
      ['a', true, false],
      ['b', true, false],
      ['c', false, false],
      ['n1', true, true],
      ['n2', false, true],
    ])
  })

  it('removes deleted items', () => {
    expect(titles([{ entityId: 'b', op: DraftOp.Delete, payload: null, base: {} }])).toEqual(['A', 'C'])
  })

  it('ignores a Save draft whose live item was deleted by someone else', () => {
    const result = applyListDrafts<Values>(live, [save('gone', { values: { title: 'X' } }, { title: 'old' })])
    expect(result.map((row) => row.id)).toEqual(['a', 'b', 'c'])
  })

  it('reorders, placing items the order does not mention after it', () => {
    const drafts = [
      save('n1', { values: { title: 'New' } }, null),
      { entityId: '*', op: DraftOp.Reorder, payload: { ids: ['c', 'n1', 'a'] }, base: null },
    ]
    expect(titles(drafts)).toEqual(['C', 'New', 'A', 'B'])
  })
})

describe('applySettingDraft', () => {
  it('uses the draft value when there is one', () => {
    expect(applySettingDraft({ phone: '1' }, undefined)).toEqual({ phone: '1' })
    expect(applySettingDraft({ phone: '1' }, save('contact', { phone: '2' }))).toEqual({ phone: '2' })
  })
})

describe('hasConflict', () => {
  const base = { isActive: true, values: { title: 'A', tags: ['x'] } }

  it('is false while the live item still matches the base, whatever the key order', () => {
    expect(hasConflict({ op: DraftOp.Save, base }, { values: { tags: ['x'], title: 'A' }, isActive: true })).toBe(false)
  })

  it('is true once someone else changed or deleted the live item', () => {
    expect(hasConflict({ op: DraftOp.Save, base }, { ...base, isActive: false })).toBe(true)
    expect(hasConflict({ op: DraftOp.Save, base }, null)).toBe(true)
  })

  it('never flags new items, reorders, or deleting something already gone', () => {
    expect(hasConflict({ op: DraftOp.Save, base: null }, null)).toBe(false)
    expect(hasConflict({ op: DraftOp.Reorder, base: null }, ['a'])).toBe(false)
    expect(hasConflict({ op: DraftOp.Delete, base }, null)).toBe(false)
  })
})

describe('itemDraftIsNoop', () => {
  it('spots a draft that puts the item back the way it is live', () => {
    expect(itemDraftIsNoop({ values: { title: 'A' }, isActive: true }, item('a', 'A'))).toBe(true)
    expect(itemDraftIsNoop({ isActive: false }, item('a', 'A'))).toBe(false)
    expect(itemDraftIsNoop({ values: { title: 'A' } }, null)).toBe(false)
  })
})

describe('publishOrder', () => {
  it('adds and shows first, then hides, deletes and reorders', () => {
    const drafts = [
      { op: DraftOp.Reorder, payload: { ids: [] }, name: 'reorder' },
      { op: DraftOp.Delete, payload: null, name: 'delete' },
      { op: DraftOp.Save, payload: { isActive: false }, name: 'hide' },
      { op: DraftOp.Save, payload: { values: {} }, name: 'edit' },
      { op: DraftOp.Save, payload: { isActive: true }, name: 'show' },
    ]
    expect(publishOrder(drafts).map((draft) => draft.name)).toEqual(['edit', 'show', 'hide', 'delete', 'reorder'])
  })
})

describe('mergeOrder', () => {
  it('drops ids that no longer exist and appends items added since', () => {
    expect(mergeOrder(['c', 'gone', 'a'], ['a', 'b', 'c', 'd'])).toEqual(['c', 'a', 'b', 'd'])
  })
})

describe('sameJson', () => {
  it('ignores key order and undefined fields but not array order', () => {
    expect(sameJson({ a: 1, b: { c: 2, d: undefined } }, { b: { c: 2 }, a: 1 })).toBe(true)
    expect(sameJson([1, 2], [2, 1])).toBe(false)
  })
})

describe('draftImageIds', () => {
  it('finds image ids in list-item values and in setting values', () => {
    expect(draftImageIds({ values: { title: 'x', imageId: 'img1' }, isActive: true })).toEqual(['img1'])
    expect(draftImageIds({ logoImageId: 'logo', ogImageId: null, name: 'LMAH' })).toEqual(['logo'])
    expect(draftImageIds({ ids: ['a'] })).toEqual([])
    expect(draftImageIds(null)).toEqual([])
  })
})
