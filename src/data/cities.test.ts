import { describe, expect, it } from 'vitest'
import {
  COMPARE_CITY_IDS,
  getCity,
  getCompareCities,
  getVerifiedRent,
} from './cities'

const STATCAN =
  'https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm'

describe('city data integrity', () => {
  it('includes all compare cities plus custom', () => {
    const compare = getCompareCities()
    expect(compare.map((c) => c.id)).toEqual([...COMPARE_CITY_IDS])
    expect(compare.some((c) => c.id === 'custom')).toBe(true)
  })

  it('ships verified StatCan Q3 2026 2BR asking rents', () => {
    const expected = [
      ['vancouver', 3050],
      ['toronto', 2680],
      ['victoria', 2630],
      ['ottawa', 2380],
    ] as const

    for (const [id, amount] of expected) {
      const rent = getVerifiedRent(id)
      expect(rent, id).toBeTruthy()
      expect(rent!.amount).toBe(amount)
      expect(rent!.currency).toBe('CAD')
      expect(rent!.date).toBe('2026-Q3')
      expect(rent!.sourceUrl).toBe(STATCAN)
      expect(rent!.verified).toBe(true)
      expect(rent!.qualifications.length).toBeGreaterThan(20)
    }
  })

  it('does not invent rents for cities without verified references', () => {
    for (const id of ['edmonton', 'calgary', 'nyc', 'london', 'tokyo']) {
      expect(getVerifiedRent(id)).toBeUndefined()
      const city = getCity(id)!
      expect(city.references).toEqual([])
      expect(city.notes?.toLowerCase()).toContain('enter your own estimate')
    }
  })
})
