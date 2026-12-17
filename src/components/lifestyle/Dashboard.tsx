import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { toPng } from 'html-to-image'
import { useApp } from '../../context/AppContext'
import { formatMoney } from '../../lib/calculations'
import { downloadDataUrl, downloadText, lifestyleToCsv } from '../../lib/export'
import {
  buildSharePayload,
  shareUrl,
} from '../../lib/share'
import { categoryMonthly } from '../../lib/calculations'
import { CategoryDonut } from '../charts/CategoryDonut'
import { IncomeExpenseBar } from '../charts/IncomeExpenseBar'
import { AnimatedNumber } from '../ui/AnimatedNumber'
import { WhatIfPanel } from './WhatIf'

export function Dashboard() {
  const { lifestyle, dashboard, saveScenario } = useApp()
  const currency = lifestyle.config.currency
  const money = (n: number) => formatMoney(n, currency)
  const cardRef = useRef<HTMLElement>(null)

  const balanceClass =
    dashboard.monthlyBalance < 0
      ? 'negative'
      : dashboard.monthlyBalance > 0
        ? 'positive'
        : ''

  const exportCsv = () => {
    downloadText(
      `tcol-${lifestyle.config.city.toLowerCase().replace(/\s+/g, '-')}.csv`,
      lifestyleToCsv(lifestyle),
      'text/csv;charset=utf-8',
    )
  }

  const exportPng = async () => {
    if (!cardRef.current) return
    const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 })
    downloadDataUrl('tcol-summary.png', dataUrl)
  }

  const copyShare = async (includePrivate: boolean) => {
    const cats = lifestyle.categories.map((c) => ({
      id: c.id,
      label: c.label,
      monthly: categoryMonthly(c),
    }))
    const payload = buildSharePayload(
      lifestyle,
      dashboard.monthlyExpenses,
      cats,
      { includePrivateValues: includePrivate },
    )
    const url = shareUrl(payload)
    await navigator.clipboard.writeText(url)
    window.alert(
      includePrivate
        ? 'Share link copied (includes income and household details).'
        : 'Share link copied (expenses only — no private income values).',
    )
  }

  const onSave = () => {
    const name = window.prompt('Scenario name', `${lifestyle.config.city} lifestyle`)
    if (!name) return
    saveScenario(name)
  }

  return (
    <section className="stack">
      <article className="panel animate-in" ref={cardRef} id="summary-card">
        <h2 style={{ marginTop: 0 }}>Live dashboard</h2>
        <p className="muted">
          Totals update as you edit. This tool models your numbers — it does not
          guarantee comfort or affordability.
        </p>
        <div className="stat-grid">
          <div className="stat">
            <div className="label">Monthly costs</div>
            <div className="value">
              <AnimatedNumber value={dashboard.monthlyExpenses} format={money} />
            </div>
          </div>
          <div className="stat">
            <div className="label">Annual costs</div>
            <div className="value">
              <AnimatedNumber value={dashboard.annualExpenses} format={money} />
            </div>
          </div>
          <div className="stat">
            <div className="label">Daily costs</div>
            <div className="value">
              <AnimatedNumber value={dashboard.dailyExpenses} format={money} />
            </div>
          </div>
          <div className="stat">
            <div className="label">Monthly net income</div>
            <div className="value">
              <AnimatedNumber value={dashboard.monthlyIncome} format={money} />
            </div>
          </div>
          <div className="stat">
            <div className="label">Monthly balance</div>
            <div className={`value ${balanceClass}`}>
              <AnimatedNumber value={dashboard.monthlyBalance} format={money} />
            </div>
          </div>
          <div className="stat">
            <div className="label">Required net + savings</div>
            <div className="value">
              <AnimatedNumber
                value={dashboard.requiredNetMonthly}
                format={money}
              />
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: '1.25rem' }}>
          <div>
            <h3>Category share</h3>
            <CategoryDonut
              data={dashboard.categoryBreakdown}
              currencyFormat={money}
            />
          </div>
          <div>
            <h3>Income vs expenses</h3>
            <IncomeExpenseBar
              income={dashboard.monthlyIncome}
              expenses={dashboard.monthlyExpenses}
              currencyFormat={money}
            />
          </div>
        </div>

        <h3>Breakdown</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Monthly</th>
              <th>Share</th>
            </tr>
          </thead>
          <tbody>
            {dashboard.categoryBreakdown.map((row) => (
              <tr key={row.id}>
                <td>{row.label}</td>
                <td>{money(row.amount)}</td>
                <td>{row.percent.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

      <div className="panel no-print">
        <h3 style={{ marginTop: 0 }}>Export & share</h3>
        <div className="row">
          <Link className="btn" to="/share">
            Open shareable card
          </Link>
          <button type="button" className="btn btn-secondary" onClick={onSave}>
            Save scenario
          </button>
          <button type="button" className="btn btn-secondary" onClick={exportCsv}>
            Download CSV
          </button>
          <button type="button" className="btn btn-secondary" onClick={exportPng}>
            Download PNG summary
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            Print / PDF
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => copyShare(false)}
          >
            Copy share link
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => copyShare(true)}
          >
            Share with private values
          </button>
        </div>
      </div>

      <WhatIfPanel />
    </section>
  )
}
