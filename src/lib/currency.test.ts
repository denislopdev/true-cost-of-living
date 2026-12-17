import { describe, expect, it } from 'vitest'
import { convertCurrency, getEffectiveRates } from './currency'
import { fxSnapshot } from '../data/fxRates'

describe('currency conversion', () => {
  it('is identity for same currency', () => {
    expect(convertCurrency(100, 'CAD', 'CAD')).toBe(100)
  })

  it('converts via CAD base rates', () => {
    const usd = convertCurrency(100, 'CAD', 'USD', fxSnapshot.rates)
    expect(usd).toBeCloseTo(73, 5)
    const back = convertCurrency(usd, 'USD', 'CAD', fxSnapshot.rates)
    expect(back).toBeCloseTo(100, 5)
  })

  it('merges manual rates when enabled', () => {
    const rates = getEffectiveRates(fxSnapshot, { USD: 0.8 }, true)
    expect(rates.USD).toBe(0.8)
    expect(rates.CAD).toBe(1)
  })
})
