import { useEffect, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import {
  categoryMonthly,
  formatHours,
  formatMoney,
  hoursPerExpense,
  itemMonthly,
} from '../lib/calculations'

export function TimePage() {
  const { lifestyle } = useApp()
  const currency = lifestyle.config.currency

  useEffect(() => {
    document.title = 'My Time | True Cost of Living'
  }, [])

  const ready =
    lifestyle.config.monthlyNetIncome > 0 && lifestyle.config.weeklyHours > 0

  const rows = useMemo(() => {
    const out: {
      key: string
      label: string
      monthly: number
      hours: number | null
    }[] = []

    for (const cat of lifestyle.categories) {
      for (const item of cat.items) {
        const monthly = itemMonthly(item, cat.enabled)
        if (monthly <= 0) continue
        out.push({
          key: `${cat.id}.${item.id}`,
          label: `${cat.label} · ${item.label}`,
          monthly,
          hours: hoursPerExpense(monthly, lifestyle.config),
        })
      }
      const catTotal = categoryMonthly(cat)
      if (catTotal > 0) {
        out.push({
          key: `${cat.id}.total`,
          label: `${cat.label} (total)`,
          monthly: catTotal,
          hours: hoursPerExpense(catTotal, lifestyle.config),
        })
      }
    }
    return out
  }, [lifestyle])

  return (
    <main className="main">
      <h1 className="page-title">My Time</h1>
      <p className="page-lead">
        Translate each expense into hours of work using your monthly net income
        and weekly hours.
      </p>

      {!ready ? (
        <div className="panel" role="status">
          <p style={{ margin: 0 }}>
            Enter a monthly net income and weekly work hours in My Lifestyle to
            calculate time cost. Missing or zero values cannot be converted.
          </p>
        </div>
      ) : (
        <section className="panel">
          <p className="muted">
            Hourly net ≈{' '}
            {formatMoney(
              lifestyle.config.monthlyNetIncome /
                ((lifestyle.config.weeklyHours * 52) / 12),
              currency,
            )}
            /hour
          </p>
          <table className="table">
            <thead>
              <tr>
                <th>Expense</th>
                <th>Monthly</th>
                <th>Work time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  <td>{row.label}</td>
                  <td>{formatMoney(row.monthly, currency)}</td>
                  <td>{row.hours == null ? '—' : formatHours(row.hours)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  )
}
