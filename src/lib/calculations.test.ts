import { describe, expect, it } from 'vitest'
import { applyPreset } from '../data/presets'
import {
  avoidedDoubleRent,
  categoryMonthly,
  computeDashboard,
  hoursPerExpense,
  itemMonthly,
  movingOneTimeTotal,
  salaryWithHours,
  totalMonthlyExpenses,
} from './calculations'
import type { ExpenseCategory, MovingCosts } from '../types'

describe('expense totaling', () => {
  it('skips disabled and includedElsewhere items', () => {
    const categories: ExpenseCategory[] = [
      {
        id: 'housing',
        label: 'Housing',
        enabled: true,
        items: [
          {
            id: 'rent',
            label: 'Rent',
            amount: 2000,
            period: 'monthly',
            enabled: true,
          },
          {
            id: 'util_in_rent',
            label: 'Utils',
            amount: 150,
            period: 'monthly',
            enabled: true,
            includedElsewhere: true,
          },
        ],
      },
      {
        id: 'food',
        label: 'Food',
        enabled: false,
        items: [
          {
            id: 'groceries',
            label: 'Groceries',
            amount: 500,
            period: 'monthly',
            enabled: true,
          },
        ],
      },
    ]

    expect(itemMonthly(categories[0].items[1], true)).toBe(0)
    expect(categoryMonthly(categories[0])).toBe(2000)
    expect(totalMonthlyExpenses(categories)).toBe(2000)
  })

  it('computes dashboard balances including negatives', () => {
    const lifestyle = applyPreset('single')
    lifestyle.config.monthlyNetIncome = 1000
    const dash = computeDashboard(lifestyle)
    expect(dash.monthlyExpenses).toBeGreaterThan(0)
    expect(dash.monthlyBalance).toBe(1000 - dash.monthlyExpenses)
    expect(dash.monthlyBalance).toBeLessThan(0)
    expect(dash.requiredNetMonthly).toBe(
      dash.monthlyExpenses + lifestyle.config.savingsGoalMonthly,
    )
  })
})

describe('time and salary', () => {
  it('returns null hours when income or hours missing', () => {
    expect(
      hoursPerExpense(100, {
        country: '',
        city: '',
        currency: 'CAD',
        adults: 1,
        children: 0,
        monthlyNetIncome: 0,
        weeklyHours: 40,
        savingsGoalMonthly: 0,
        preset: 'custom',
      }),
    ).toBeNull()
  })

  it('computes gross from user deduction percent only', () => {
    const result = salaryWithHours(
      3000,
      { savingsGoalMonthly: 500, effectiveDeductionPercent: 25 },
      40,
    )
    expect(result.requiredMonthlyNet).toBe(3500)
    expect(result.requiredMonthlyGross).toBeCloseTo(3500 / 0.75, 5)
    expect(result.requiredHourlyNet).toBeCloseTo(3500 / ((40 * 52) / 12), 5)
  })
})

describe('moving', () => {
  it('sums one-time costs and avoided overlap rent', () => {
    const costs: MovingCosts = {
      deposit: 1000,
      initialRent: 2000,
      transport: 500,
      travel: 300,
      furniture: 700,
      setup: 200,
      emergencyReserve: 1000,
      other: 100,
      overlapMonthsAvoided: 1,
    }
    expect(movingOneTimeTotal(costs)).toBe(5800)
    expect(avoidedDoubleRent(2000, 1)).toBe(2000)
  })
})
