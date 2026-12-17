import type { CurrencyCode, FxSnapshot } from '../types'
import { fxSnapshot } from '../data/fxRates'

export function getEffectiveRates(
  snapshot: FxSnapshot = fxSnapshot,
  manual?: Partial<Record<CurrencyCode, number>>,
  useManual = false,
): Record<CurrencyCode, number> {
  if (useManual && manual) {
    return { ...snapshot.rates, ...manual }
  }
  return snapshot.rates
}

/** Convert amount from one currency to another via CAD-based snapshot rates. */
export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: Record<CurrencyCode, number> = fxSnapshot.rates,
): number {
  if (from === to) return amount
  const fromRate = rates[from]
  const toRate = rates[to]
  if (!fromRate || !toRate) return amount
  const inBase = amount / fromRate
  return inBase * toRate
}

export const CURRENCY_OPTIONS: { code: CurrencyCode; label: string }[] = [
  { code: 'CAD', label: 'CAD — Canadian Dollar' },
  { code: 'USD', label: 'USD — US Dollar' },
  { code: 'GBP', label: 'GBP — British Pound' },
  { code: 'EUR', label: 'EUR — Euro' },
  { code: 'ILS', label: 'ILS — Israeli Shekel' },
  { code: 'AED', label: 'AED — UAE Dirham' },
  { code: 'JPY', label: 'JPY — Japanese Yen' },
]
