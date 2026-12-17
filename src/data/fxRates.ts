import type { FxSnapshot } from '../types'

/**
 * Static FX snapshot — rates are units of currency per 1 CAD.
 * Dated snapshot only; no live FX API. Users may override via manual rates.
 */
export const fxSnapshot: FxSnapshot = {
  asOf: '2026-03-15',
  source: 'Manual dated snapshot for offline calculator use (not a live market feed)',
  base: 'CAD',
  rates: {
    CAD: 1,
    USD: 0.73,
    GBP: 0.56,
    EUR: 0.67,
    ILS: 2.68,
    AED: 2.68,
    JPY: 109,
  },
}
