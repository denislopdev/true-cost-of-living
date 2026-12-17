import type { ExpenseCategory, LifestyleState, PersonalConfig, PresetId } from '../types'
import { cloneCategories, createDefaultCategories } from './expenseDefaults'

function setAmount(
  categories: ExpenseCategory[],
  categoryId: string,
  itemId: string,
  amount: number,
  period: 'monthly' | 'weekly' | 'annual' | 'daily' = 'monthly',
): void {
  const cat = categories.find((c) => c.id === categoryId)
  const item = cat?.items.find((i) => i.id === itemId)
  if (item) {
    item.amount = amount
    item.period = period
    item.enabled = true
  }
}

const baseConfig = (): PersonalConfig => ({
  country: 'Canada',
  city: 'Edmonton',
  currency: 'CAD',
  adults: 1,
  children: 0,
  monthlyNetIncome: 0,
  weeklyHours: 40,
  savingsGoalMonthly: 0,
  preset: 'custom',
})

export const PRESET_LABELS: Record<PresetId, string> = {
  single: 'Single',
  couple: 'Couple',
  family: 'Family',
  student: 'Student',
  retired: 'Retired',
  custom: 'Custom',
}

/**
 * Preset starting points — editable placeholders, not market claims.
 * Amounts are labeled as user-editable estimates in the UI.
 */
export function applyPreset(preset: PresetId): LifestyleState {
  const config = baseConfig()
  config.preset = preset
  const categories = createDefaultCategories()

  switch (preset) {
    case 'single':
      config.adults = 1
      config.children = 0
      config.monthlyNetIncome = 4500
      config.weeklyHours = 40
      config.savingsGoalMonthly = 400
      setAmount(categories, 'housing', 'rent_mortgage', 1600)
      setAmount(categories, 'food', 'groceries', 400)
      setAmount(categories, 'food', 'restaurants', 200)
      setAmount(categories, 'transportation', 'transit', 120)
      setAmount(categories, 'utilities', 'internet', 80)
      setAmount(categories, 'utilities', 'phone', 70)
      setAmount(categories, 'utilities', 'electricity', 90)
      setAmount(categories, 'personal', 'gym', 50)
      setAmount(categories, 'entertainment', 'streaming', 30)
      break
    case 'couple':
      config.adults = 2
      config.children = 0
      config.monthlyNetIncome = 7500
      config.weeklyHours = 40
      config.savingsGoalMonthly = 800
      setAmount(categories, 'housing', 'rent_mortgage', 2200)
      setAmount(categories, 'food', 'groceries', 700)
      setAmount(categories, 'food', 'restaurants', 350)
      setAmount(categories, 'transportation', 'fuel', 250)
      setAmount(categories, 'transportation', 'auto_insurance', 180)
      setAmount(categories, 'utilities', 'internet', 90)
      setAmount(categories, 'utilities', 'phone', 120)
      setAmount(categories, 'utilities', 'electricity', 140)
      setAmount(categories, 'personal', 'subscriptions', 40)
      setAmount(categories, 'entertainment', 'events', 150)
      break
    case 'family':
      config.adults = 2
      config.children = 2
      config.monthlyNetIncome = 9000
      config.weeklyHours = 40
      config.savingsGoalMonthly = 1000
      setAmount(categories, 'housing', 'rent_mortgage', 2800)
      setAmount(categories, 'food', 'groceries', 1100)
      setAmount(categories, 'food', 'restaurants', 250)
      setAmount(categories, 'transportation', 'fuel', 300)
      setAmount(categories, 'transportation', 'auto_insurance', 220)
      setAmount(categories, 'utilities', 'electricity', 180)
      setAmount(categories, 'utilities', 'internet', 100)
      setAmount(categories, 'utilities', 'phone', 140)
      setAmount(categories, 'family', 'childcare', 1600)
      setAmount(categories, 'family', 'activities', 200)
      setAmount(categories, 'personal', 'healthcare', 150)
      break
    case 'student':
      config.adults = 1
      config.children = 0
      config.monthlyNetIncome = 1800
      config.weeklyHours = 20
      config.savingsGoalMonthly = 50
      setAmount(categories, 'housing', 'rent_mortgage', 900)
      setAmount(categories, 'food', 'groceries', 280)
      setAmount(categories, 'food', 'coffee', 60)
      setAmount(categories, 'transportation', 'transit', 100)
      setAmount(categories, 'utilities', 'internet', 60)
      setAmount(categories, 'utilities', 'phone', 45)
      setAmount(categories, 'personal', 'subscriptions', 20)
      setAmount(categories, 'other', 'debt', 200)
      break
    case 'retired':
      config.adults = 2
      config.children = 0
      config.monthlyNetIncome = 5000
      config.weeklyHours = 0
      config.savingsGoalMonthly = 200
      setAmount(categories, 'housing', 'rent_mortgage', 1800)
      setAmount(categories, 'food', 'groceries', 600)
      setAmount(categories, 'food', 'restaurants', 200)
      setAmount(categories, 'transportation', 'fuel', 120)
      setAmount(categories, 'utilities', 'electricity', 130)
      setAmount(categories, 'utilities', 'internet', 80)
      setAmount(categories, 'personal', 'healthcare', 250)
      setAmount(categories, 'travel', 'local_travel', 200)
      setAmount(categories, 'entertainment', 'hobbies', 100)
      break
    case 'custom':
    default:
      config.monthlyNetIncome = 0
      break
  }

  return { config, categories: cloneCategories(categories) }
}

export function emptyLifestyle(): LifestyleState {
  return {
    config: baseConfig(),
    categories: createDefaultCategories(),
  }
}
