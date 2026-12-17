import { describe, expect, it } from 'vitest'
import { fromMonthly, toAnnual, toDaily, toMonthly } from './normalize'

describe('toMonthly', () => {
  it('normalizes daily weekly monthly annual', () => {
    expect(toMonthly(10, 'monthly')).toBe(10)
    expect(toMonthly(120, 'annual')).toBe(10)
    expect(toMonthly(52, 'weekly')).toBeCloseTo(225.333, 2)
    expect(toMonthly(1, 'daily')).toBeCloseTo(30.416, 2)
  })

  it('round-trips monthly amounts', () => {
    const monthly = 1500
    expect(fromMonthly(toMonthly(monthly, 'monthly'), 'monthly')).toBe(monthly)
    expect(toAnnual(monthly, 'monthly')).toBe(18000)
    expect(toDaily(365, 'annual')).toBeCloseTo(1, 5)
  })
})
