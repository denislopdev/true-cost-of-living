import { useEffect, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { useApp } from '../context/AppContext'
import { computeDashboard, formatMoney } from '../lib/calculations'
import { downloadText, lifestyleToCsv } from '../lib/export'

export function ScenariosPage() {
  const {
    scenarios,
    saveScenario,
    renameScenario,
    duplicateScenario,
    deleteScenario,
    loadScenario,
    lifestyle,
  } = useApp()
  const [name, setName] = useState('')
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Saved Scenarios | True Cost of Living'
  }, [])

  return (
    <main className="main">
      <h1 className="page-title">Saved Scenarios</h1>
      <p className="page-lead">
        Scenarios stay in this browser via localStorage. Export CSV or a PNG
        summary anytime.
      </p>

      <section className="panel row">
        <div className="field" style={{ flex: 2 }}>
          <label htmlFor="scenario-name">New scenario name</label>
          <input
            id="scenario-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`${lifestyle.config.city} plan`}
          />
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => {
            saveScenario(name || `${lifestyle.config.city} plan`)
            setName('')
          }}
        >
          Save current lifestyle
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() =>
            downloadText(
              'tcol-current.csv',
              lifestyleToCsv(lifestyle),
              'text/csv;charset=utf-8',
            )
          }
        >
          Export current CSV
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={async () => {
            if (!cardRef.current) return
            const url = await toPng(cardRef.current, { pixelRatio: 2 })
            const a = document.createElement('a')
            a.href = url
            a.download = 'tcol-scenario-card.png'
            a.click()
          }}
        >
          PNG result card
        </button>
      </section>

      <div className="panel" ref={cardRef} style={{ marginTop: '1rem' }}>
        <h2 style={{ marginTop: 0 }}>Shareable result card</h2>
        <p>
          {lifestyle.config.city}, {lifestyle.config.country} ·{' '}
          {lifestyle.config.currency}
        </p>
        {(() => {
          const dash = computeDashboard(lifestyle)
          return (
            <div className="stat-grid">
              <div className="stat">
                <div className="label">Monthly costs</div>
                <div className="value">
                  {formatMoney(dash.monthlyExpenses, lifestyle.config.currency)}
                </div>
              </div>
              <div className="stat">
                <div className="label">Balance</div>
                <div className="value">
                  {formatMoney(dash.monthlyBalance, lifestyle.config.currency)}
                </div>
              </div>
            </div>
          )
        })()}
        <p className="muted" style={{ fontSize: '0.8rem' }}>
          True Cost of Living · Denis Lop
        </p>
      </div>

      <section style={{ marginTop: '1.25rem' }}>
        {scenarios.length === 0 ? (
          <p className="muted">No saved scenarios yet.</p>
        ) : (
          <table className="table panel" style={{ padding: '0.5rem 1rem' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{new Date(s.updatedAt).toLocaleString()}</td>
                  <td>
                    <div className="row">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => loadScenario(s.id)}
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          const next = window.prompt('Rename scenario', s.name)
                          if (next) renameScenario(s.id, next)
                        }}
                      >
                        Rename
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => duplicateScenario(s.id)}
                      >
                        Duplicate
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => deleteScenario(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  )
}
