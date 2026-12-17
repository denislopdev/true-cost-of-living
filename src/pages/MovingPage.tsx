import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import {
  avoidedDoubleRent,
  formatMoney,
  movingOneTimeTotal,
} from '../lib/calculations'
import { categoryMonthly } from '../lib/calculations'

const FIELDS = [
  { key: 'deposit', label: 'Deposit / last month' },
  { key: 'initialRent', label: 'First month rent (destination)' },
  { key: 'transport', label: 'Moving transport / truck' },
  { key: 'travel', label: 'Travel to new city' },
  { key: 'furniture', label: 'Furniture / appliances' },
  { key: 'setup', label: 'Setup / connection fees' },
  { key: 'emergencyReserve', label: 'Emergency reserve' },
  { key: 'other', label: 'Other one-time costs' },
] as const

export function MovingPage() {
  const { lifestyle, moving, setMoving } = useApp()
  const currency = lifestyle.config.currency

  useEffect(() => {
    document.title = 'Moving Simulator | True Cost of Living'
  }, [])

  const housing = lifestyle.categories.find((c) => c.id === 'housing')
  const currentRentMonthly = housing ? categoryMonthly(housing) : 0
  const oneTime = movingOneTimeTotal(moving)
  const avoided = avoidedDoubleRent(
    currentRentMonthly,
    moving.overlapMonthsAvoided,
  )

  return (
    <main className="main">
      <h1 className="page-title">Moving Simulator</h1>
      <p className="page-lead">
        Separate one-time move costs from recurring lifestyle expenses. Plan
        overlap carefully so you do not double-count rent.
      </p>

      <div className="grid-2">
        <section className="panel stack">
          <h2>One-time move costs</h2>
          {FIELDS.map((field) => (
            <div className="field" key={field.key}>
              <label htmlFor={field.key}>{field.label}</label>
              <input
                id={field.key}
                type="number"
                min={0}
                value={moving[field.key]}
                onChange={(e) =>
                  setMoving({ [field.key]: Number(e.target.value) || 0 })
                }
              />
            </div>
          ))}
          <div className="field">
            <label htmlFor="overlap">
              Overlap months avoided (no double rent)
            </label>
            <input
              id="overlap"
              type="number"
              min={0}
              step={0.5}
              value={moving.overlapMonthsAvoided}
              onChange={(e) =>
                setMoving({
                  overlapMonthsAvoided: Number(e.target.value) || 0,
                })
              }
            />
          </div>
        </section>

        <section className="panel stack">
          <h2>Summary</h2>
          <div className="stat-grid">
            <div className="stat">
              <div className="label">One-time total</div>
              <div className="value">{formatMoney(oneTime, currency)}</div>
            </div>
            <div className="stat">
              <div className="label">Current housing (monthly)</div>
              <div className="value">
                {formatMoney(currentRentMonthly, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Double-rent avoided</div>
              <div className="value positive">
                {formatMoney(avoided, currency)}
              </div>
            </div>
            <div className="stat">
              <div className="label">Net cash needed (approx.)</div>
              <div className="value">
                {formatMoney(Math.max(0, oneTime - avoided), currency)}
              </div>
            </div>
          </div>
          <p className="muted">
            Destination first-month rent is listed under one-time costs. Keep
            ongoing rent only in My Lifestyle after you move so months are not
            counted twice.
          </p>
        </section>
      </div>
    </main>
  )
}
