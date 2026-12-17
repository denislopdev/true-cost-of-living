import type { Period } from '../types'

/** Convert any period amount to a monthly equivalent. */
export function toMonthly(amount: number, period: Period): number {
  if (!Number.isFinite(amount)) return 0
  switch (period) {
    case 'daily':
      return (amount * 365) / 12
    case 'weekly':
      return (amount * 52) / 12
    case 'monthly':
      return amount
    case 'annual':
      return amount / 12
    default:
      return amount
  }
}

export function fromMonthly(monthly: number, period: Period): number {
  if (!Number.isFinite(monthly)) return 0
  switch (period) {
    case 'daily':
      return (monthly * 12) / 365
    case 'weekly':
      return (monthly * 12) / 52
    case 'monthly':
      return monthly
    case 'annual':
      return monthly * 12
    default:
      return monthly
  }
}

export function toAnnual(amount: number, period: Period): number {
  return toMonthly(amount, period) * 12
}

export function toDaily(amount: number, period: Period): number {
  return (toMonthly(amount, period) * 12) / 365
}
