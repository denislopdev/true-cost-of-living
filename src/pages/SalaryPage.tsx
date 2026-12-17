import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { formatMoney, salaryWithHours } from '../lib/calculations'

export function SalaryPage() {
  const { lifestyle, dashboard, salary, setSalary } = useApp()
  const currency = lifestyle.config.currency

  useEffect(() => {
    document.title = 'Salary Calculator | True Cost of Living'
  }, [])

  const result = salaryWithHours(
    dashboard.monthlyExpenses,
    {
      savingsGoalMonthly:
        salary.savingsGoalMonthly || lifestyle.config.savingsGoalMonthly,
      effectiveDeductionPercent: salary.effectiveDeductionPercent,
    },
    lifestyle.config.weeklyHours,
  )

  return (
    <main className="main">
      <h1 className="page-title">Salary Calculator</h1>
      <p className="page-lead">
        Required net income is derived from your lifestyle expenses and savings
        goal. Gross uses only the effective deduction percentage you enter —
        this app never invents tax rates.
      </p>

      <div className="grid-2">
        <section className="panel stack">
          <h2>Inputs</h2>
          <div className="field">
            <label htmlFor="sal-savings">Monthly savings goal</label>
            <input
              id="sal-savings"
              type="number"
              min={0}
              value={salary.savingsGoalMonthly || lifestyle.config.savingsGoalMonthly}
              onChange={(e) =>
                setSalary({ savingsGoalMonthly: Number(e.target.value) || 0 })
              }
            />
          </div>
          <div className="field">
            <label htmlFor="deduction">
              Effective deduction % (taxes + benefits you estimate)
            </label>
            <input
              id="deduction"
              type="number"
              min={0}
              max={99}
              step={0.5}
              value={salary.effectiveDeductionPercent}
              onChange={(e) =>
                setSalary({
                  effectiveDeductionPercent: Number(e.target.value) || 0,
                })
              }
            />
          </div>
          <p className="muted">
            Weekly hours from My Lifestyle: {lifestyle.config.weeklyHours || '—'}
          </p>
        </section>

        <section className="panel">
          <h2>Required income</h2>
          <div className="stat-grid">
            <div className="stat">
              <div className="label">Monthly net</div>
              <div className="value">
                {formatMoney(result.requiredMonthlyNet, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Annual net</div>
              <div className="value">
                {formatMoney(result.requiredAnnualNet, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Hourly net</div>
              <div className="value">
                {result.requiredHourlyNet == null
                  ? 'Enter weekly hours'
                  : formatMoney(result.requiredHourlyNet, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Monthly gross (est.)</div>
              <div className="value">
                {formatMoney(result.requiredMonthlyGross, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Annual gross (est.)</div>
              <div className="value">
                {formatMoney(result.requiredAnnualGross, currency)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
