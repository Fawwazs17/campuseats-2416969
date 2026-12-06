import { describe, it, expect } from 'vitest'
import { addRecent } from '../features.js'

const dish = (id) => ({ id, name: `Dish ${id}`, price: 5, vendorId: 'v1' })

describe('addRecent (Recently viewed, digit 9)', () => {
  it('puts the newest item first', () => {
    const list = addRecent([dish('a'), dish('b')], dish('c'))
    expect(list.map((d) => d.id)).toEqual(['c', 'a', 'b'])
  })

  it('does not keep a duplicate: viewing an item again moves it to the front', () => {
    const list = addRecent([dish('a'), dish('b'), dish('c')], dish('b'))
    expect(list.map((d) => d.id)).toEqual(['b', 'a', 'c'])
  })

  it('keeps at most 5 items and drops the oldest', () => {
    const five = ['e', 'd', 'c', 'b', 'a'].map(dish)
    const list = addRecent(five, dish('f'))
    expect(list.map((d) => d.id)).toEqual(['f', 'e', 'd', 'c', 'b'])
  })

  it('works on an empty list (first item ever viewed)', () => {
    expect(addRecent([], dish('a'))).toEqual([dish('a')])
  })

  it('does not change the list passed in', () => {
    const before = [dish('a'), dish('b')]
    addRecent(before, dish('a'))
    expect(before.map((d) => d.id)).toEqual(['a', 'b'])
  })
})
