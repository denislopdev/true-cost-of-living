import type { LifestyleState } from '../types'
import { categoryMonthly, computeDashboard, formatMoney } from './calculations'
import { toMonthly } from './normalize'

export function lifestyleToCsv(lifestyle: LifestyleState): string {
  const rows: string[][] = [
    ['Section', 'Field', 'Value', 'Period', 'Enabled', 'Included elsewhere'],
    ['Config', 'Country', lifestyle.config.country, '', '', ''],
    ['Config', 'City', lifestyle.config.city, '', '', ''],
    ['Config', 'Currency', lifestyle.config.currency, '', '', ''],
    ['Config', 'Adults', String(lifestyle.config.adults), '', '', ''],
    ['Config', 'Children', String(lifestyle.config.children), '', '', ''],
    [
      'Config',
      'Monthly net income',
      String(lifestyle.config.monthlyNetIncome),
      'monthly',
      '',
      '',
    ],
    [
      'Config',
      'Weekly hours',
      String(lifestyle.config.weeklyHours),
      'weekly',
      '',
      '',
    ],
    [
      'Config',
      'Savings goal',
      String(lifestyle.config.savingsGoalMonthly),
      'monthly',
      '',
      '',
    ],
  ]

  for (const cat of lifestyle.categories) {
    for (const item of cat.items) {
      rows.push([
        cat.label,
        item.label,
        String(item.amount),
        item.period,
        String(item.enabled && cat.enabled),
        String(!!item.includedElsewhere),
      ])
    }
    rows.push([
      cat.label,
      'Category monthly total',
      String(categoryMonthly(cat)),
      'monthly',
      String(cat.enabled),
      '',
    ])
  }

  const dash = computeDashboard(lifestyle)
  rows.push(['Totals', 'Monthly expenses', String(dash.monthlyExpenses), 'monthly', '', ''])
  rows.push(['Totals', 'Annual expenses', String(dash.annualExpenses), 'annual', '', ''])
  rows.push(['Totals', 'Monthly balance', String(dash.monthlyBalance), 'monthly', '', ''])

  return rows.map((r) => r.map(csvEscape).join(',')).join('\n')
}

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`
  return value
}

export function downloadText(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadDataUrl(filename: string, dataUrl: string): void {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

export function summaryLines(lifestyle: LifestyleState): string[] {
  const dash = computeDashboard(lifestyle)
  const c = lifestyle.config.currency
  return [
    `True Cost of Living — ${lifestyle.config.city}, ${lifestyle.config.country}`,
    `Monthly expenses: ${formatMoney(dash.monthlyExpenses, c)}`,
    `Monthly income (net): ${formatMoney(dash.monthlyIncome, c)}`,
    `Monthly balance: ${formatMoney(dash.monthlyBalance, c)}`,
    `Required net (with savings): ${formatMoney(dash.requiredNetMonthly, c)}`,
    ...dash.categoryBreakdown.map(
      (b) => `  ${b.label}: ${formatMoney(b.amount, c)} (${b.percent.toFixed(1)}%)`,
    ),
  ]
}

export function itemMonthlyAmount(
  amount: number,
  period: Parameters<typeof toMonthly>[1],
): number {
  return toMonthly(amount, period)
}
