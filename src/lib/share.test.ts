import { describe, expect, it } from 'vitest'
import {
  buildSharePayload,
  decodeShareHash,
  encodeShareHash,
} from './share'
import { applyPreset } from '../data/presets'

describe('share payload', () => {
  it('omits private values by default and round-trips hash', () => {
    const lifestyle = applyPreset('single')
    const payload = buildSharePayload(lifestyle, 2500, [], {
      includePrivateValues: false,
    })
    expect(payload.monthlyNetIncome).toBeUndefined()
    expect(payload.monthlyExpenses).toBe(2500)

    const hash = encodeShareHash(payload)
    const decoded = decodeShareHash(hash)
    expect(decoded).toEqual(payload)
  })

  it('includes private values when opted in', () => {
    const lifestyle = applyPreset('single')
    const payload = buildSharePayload(lifestyle, 2500, [], {
      includePrivateValues: true,
    })
    expect(payload.monthlyNetIncome).toBe(lifestyle.config.monthlyNetIncome)
    expect(payload.weeklyHours).toBe(lifestyle.config.weeklyHours)
  })
})
