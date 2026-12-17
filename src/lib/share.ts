import type { LifestyleState, ShareOptions } from '../types'

export interface SharePayload {
  v: 1
  name?: string
  city?: string
  country?: string
  currency?: string
  monthlyExpenses?: number
  /** Private fields only when opted in */
  monthlyNetIncome?: number
  weeklyHours?: number
  adults?: number
  children?: number
  categories?: { id: string; label: string; monthly: number }[]
}

export function buildSharePayload(
  lifestyle: LifestyleState,
  monthlyExpenses: number,
  categoryMonthly: { id: string; label: string; monthly: number }[],
  options: ShareOptions,
): SharePayload {
  const payload: SharePayload = {
    v: 1,
    city: lifestyle.config.city,
    country: lifestyle.config.country,
    currency: lifestyle.config.currency,
    monthlyExpenses,
    categories: categoryMonthly,
  }

  if (options.includePrivateValues) {
    payload.monthlyNetIncome = lifestyle.config.monthlyNetIncome
    payload.weeklyHours = lifestyle.config.weeklyHours
    payload.adults = lifestyle.config.adults
    payload.children = lifestyle.config.children
  }

  return payload
}

export function encodeShareHash(payload: SharePayload): string {
  const json = JSON.stringify(payload)
  const b64 = btoa(unescape(encodeURIComponent(json)))
  return `#share=${b64}`
}

export function decodeShareHash(hash: string): SharePayload | null {
  try {
    const match = hash.match(/#share=([^&]+)/)
    if (!match) return null
    const json = decodeURIComponent(escape(atob(match[1])))
    return JSON.parse(json) as SharePayload
  } catch {
    return null
  }
}

export function shareUrl(payload: SharePayload): string {
  const base = `${window.location.origin}${window.location.pathname}`
  return `${base}${encodeShareHash(payload)}`
}
