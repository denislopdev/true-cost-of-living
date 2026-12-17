import type {
  ExpenseCategory,
  ExpenseItem,
  LifestyleState,
  MovingCosts,
  PersonalConfig,
  SalaryInputs,
} from '../types'
import { toMonthly } from './normalize'

export function isItemActive(item: ExpenseItem, categoryEnabled: boolean): boolean {
  return (
    categoryEnabled &&
    item.enabled &&
    !item.includedElsewhere &&
    Number.isFinite(item.amount) &&
    item.amount !== 0
  )
}

export function itemMonthly(item: ExpenseItem, categoryEnabled: boolean): number {
  if (!isItemActive(item, categoryEnabled)) return 0
  return toMonthly(item.amount, item.period)
}

export function categoryMonthly(category: ExpenseCategory): number {
  if (!category.enabled) return 0
  return category.items.reduce((sum, item) => sum + itemMonthly(item, true), 0)
}

export function totalMonthlyExpenses(categories: ExpenseCategory[]): number {
  return categories.reduce((sum, cat) => sum + categoryMonthly(cat), 0)
}

export interface DashboardTotals {
  monthlyExpenses: number
  annualExpenses: number
  dailyExpenses: number
  monthlyIncome: number
  annualIncome: number
  monthlyBalance: number
  annualBalance: number
  requiredNetMonthly: number
  requiredNetAnnual: number
  categoryBreakdown: { id: string; label: string; amount: number; percent: number }[]
}

export function computeDashboard(
  lifestyle: LifestyleState,
): DashboardTotals {
  const { config, categories } = lifestyle
  const monthlyExpenses = totalMonthlyExpenses(categories)
  const monthlyIncome = config.monthlyNetIncome || 0
  const savings = config.savingsGoalMonthly || 0
  const requiredNetMonthly = monthlyExpenses + savings

  const categoryBreakdown = categories
    .map((cat) => {
      const amount = categoryMonthly(cat)
      return {
        id: cat.id,
        label: cat.label,
        amount,
        percent: monthlyExpenses > 0 ? (amount / monthlyExpenses) * 100 : 0,
      }
    })
    .filter((c) => c.amount > 0)

  return {
    monthlyExpenses,
    annualExpenses: monthlyExpenses * 12,
    dailyExpenses: (monthlyExpenses * 12) / 365,
    monthlyIncome,
    annualIncome: monthlyIncome * 12,
    monthlyBalance: monthlyIncome - monthlyExpenses,
    annualBalance: (monthlyIncome - monthlyExpenses) * 12,
    requiredNetMonthly,
    requiredNetAnnual: requiredNetMonthly * 12,
    categoryBreakdown,
  }
}

export function hoursPerExpense(
  expenseMonthly: number,
  config: PersonalConfig,
): number | null {
  const income = config.monthlyNetIncome
  const hours = config.weeklyHours
  if (!income || income <= 0 || !hours || hours <= 0) return null
  const hourlyNet = income / ((hours * 52) / 12)
  if (hourlyNet <= 0) return null
  return expenseMonthly / hourlyNet
}

export function computeSalary(
  requiredNetMonthly: number,
  inputs: SalaryInputs,
): {
  requiredMonthlyNet: number
  requiredAnnualNet: number
  requiredHourlyNet: number | null
  requiredMonthlyGross: number
  requiredAnnualGross: number
  weeklyHours: number
} {
  const deduction = Math.min(Math.max(inputs.effectiveDeductionPercent, 0), 99.9)
  const netFactor = 1 - deduction / 100
  const monthlyNet = requiredNetMonthly + (inputs.savingsGoalMonthly || 0)
  const monthlyGross = netFactor > 0 ? monthlyNet / netFactor : 0

  return {
    requiredMonthlyNet: monthlyNet,
    requiredAnnualNet: monthlyNet * 12,
    requiredHourlyNet: null,
    requiredMonthlyGross: monthlyGross,
    requiredAnnualGross: monthlyGross * 12,
    weeklyHours: 0,
  }
}

export function salaryWithHours(
  requiredNetMonthly: number,
  inputs: SalaryInputs,
  weeklyHours: number,
): ReturnType<typeof computeSalary> {
  const base = computeSalary(requiredNetMonthly, inputs)
  const hoursMonth = weeklyHours > 0 ? (weeklyHours * 52) / 12 : 0
  return {
    ...base,
    weeklyHours,
    requiredHourlyNet: hoursMonth > 0 ? base.requiredMonthlyNet / hoursMonth : null,
  }
}

export function movingOneTimeTotal(costs: MovingCosts): number {
  return (
    (costs.deposit || 0) +
    (costs.initialRent || 0) +
    (costs.transport || 0) +
    (costs.travel || 0) +
    (costs.furniture || 0) +
    (costs.setup || 0) +
    (costs.emergencyReserve || 0) +
    (costs.other || 0)
  )
}

/** Estimate avoided double-rent when overlap is planned carefully. */
export function avoidedDoubleRent(
  monthlyRent: number,
  overlapMonthsAvoided: number,
): number {
  return Math.max(0, monthlyRent) * Math.max(0, overlapMonthsAvoided)
}

export function formatMoney(
  amount: number,
  currency: string,
  locale = 'en-CA',
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount)
  } catch {
    return `${currency} ${amount.toFixed(2)}`
  }
}

export function formatHours(hours: number): string {
  if (!Number.isFinite(hours)) return '—'
  if (hours < 1) return `${Math.round(hours * 60)} min`
  if (hours < 10) return `${hours.toFixed(1)} h`
  return `${Math.round(hours)} h`
}
