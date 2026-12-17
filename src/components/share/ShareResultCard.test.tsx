import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ShareResultCard } from './ShareResultCard'

const baseData = {
  city: 'Calgary',
  country: 'Canada',
  currency: 'CAD',
  monthlyExpenses: 4200,
  annualExpenses: 50400,
  dailyExpenses: 138.08,
  categoryBreakdown: [
    { id: 'housing', label: 'Housing', amount: 2100, percent: 50 },
    { id: 'food', label: 'Food', amount: 840, percent: 20 },
    { id: 'transport', label: 'Transport', amount: 420, percent: 10 },
  ],
  monthlyIncome: 6000,
  monthlyBalance: 1800,
}

describe('ShareResultCard', () => {
  it('renders city totals and breakdown without private values by default', () => {
    render(<ShareResultCard data={baseData} animate={false} />)

    expect(
      screen.getByRole('article', { name: 'Shareable result card' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Calgary, Canada/)).toBeInTheDocument()
    expect(screen.getByText('Expenses only')).toBeInTheDocument()
    expect(screen.getByText('Housing')).toBeInTheDocument()
    expect(screen.queryByText('Monthly net income')).not.toBeInTheDocument()
    expect(screen.queryByText('Monthly balance')).not.toBeInTheDocument()
  })

  it('shows private totals when opted in', () => {
    render(
      <ShareResultCard data={baseData} includePrivate animate={false} />,
    )

    expect(screen.getByText('Monthly net income')).toBeInTheDocument()
    expect(screen.getByText('Monthly balance')).toBeInTheDocument()
    expect(screen.getByText('Includes private values')).toBeInTheDocument()
  })
})
