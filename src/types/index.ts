export type Period = 'daily' | 'weekly' | 'monthly' | 'annual'

export type CurrencyCode = 'CAD' | 'USD' | 'GBP' | 'EUR' | 'ILS' | 'AED' | 'JPY'

export type ExpenseCategoryId =
  | 'housing'
  | 'food'
  | 'transportation'
  | 'utilities'
  | 'family'
  | 'personal'
  | 'entertainment'
  | 'travel'
  | 'other'

export type PresetId =
  | 'single'
  | 'couple'
  | 'family'
  | 'student'
  | 'retired'
  | 'custom'

export interface ExpenseItem {
  id: string
  label: string
  amount: number
  period: Period
  enabled: boolean
  /** When true, this item is covered by another category (e.g. utilities in rent). */
  includedElsewhere?: boolean
  notes?: string
}

export interface ExpenseCategory {
  id: ExpenseCategoryId
  label: string
  enabled: boolean
  items: ExpenseItem[]
}

export interface PersonalConfig {
  country: string
  city: string
  currency: CurrencyCode
  adults: number
  children: number
  monthlyNetIncome: number
  weeklyHours: number
  savingsGoalMonthly: number
  preset: PresetId
}

export interface LifestyleState {
  config: PersonalConfig
  categories: ExpenseCategory[]
}

export interface CityReference {
  city: string
  country: string
  amount: number
  currency: CurrencyCode
  category: string
  sourceUrl: string
  period: string
  date: string
  type: string
  qualifications: string
  verified: boolean
}

export interface CityProfile {
  id: string
  name: string
  country: string
  currency: CurrencyCode
  region?: string
  references: CityReference[]
  notes?: string
}

export interface FxRate {
  from: CurrencyCode
  to: CurrencyCode
  rate: number
}

export interface FxSnapshot {
  asOf: string
  source: string
  base: CurrencyCode
  rates: Record<CurrencyCode, number>
}

export interface MovingCosts {
  deposit: number
  initialRent: number
  transport: number
  travel: number
  furniture: number
  setup: number
  emergencyReserve: number
  other: number
  /** Months of overlapping rent to avoid when destination rent starts. */
  overlapMonthsAvoided: number
}

export interface SalaryInputs {
  savingsGoalMonthly: number
  effectiveDeductionPercent: number
}

export interface SavedScenario {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  lifestyle: LifestyleState
  moving?: MovingCosts
  salary?: SalaryInputs
}

export interface ShareOptions {
  includePrivateValues: boolean
}

export interface AppSettings {
  theme: 'light' | 'dark'
  buyMeACoffeeUrl?: string
  analyticsScriptUrl?: string
  manualFxRates: Partial<Record<CurrencyCode, number>>
  useManualFx: boolean
}
