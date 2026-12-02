import { describe, it, expect } from 'vitest'
import { filterBySpice } from '../features.js'

const items = [
  { id: '1', name: 'Nasi Putih', spiceLevel: 0 },
  { id: '2', name: 'Ayam Buttermilk', spiceLevel: 1 },
  { id: '3', name: 'Mee Tarik', spiceLevel: 3 },
  { id: '4', name: 'Telur Kicap' } //treated as spice level 0
]

describe('filterBySpice', () => {
  it('shows only non-spicy items when maxSpice is 0', () => {
    const result = filterBySpice(items, 0)

    expect(result.map(item => item.name)).toEqual([
      'Nasi Putih',
      'Telur Kicap'
    ])
  })

  it('shows all items when maxSpice is 3', () => {
    const result = filterBySpice(items, 3)

    expect(result).toHaveLength(4)
  })

  it('treats items without spiceLevel as level 0', () => {
    const result = filterBySpice(items, 0)

    expect(result.some(item => item.name === 'Telur Kicap')).toBe(true)
  })
})