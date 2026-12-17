import { useApp } from '../../context/AppContext'
import { computeDashboard, formatMoney } from '../../lib/calculations'

export function WhatIfPanel() {
  const {
    lifestyle,
    whatIf,
    setWhatIf,
    applyWhatIfAsCurrent,
  } = useApp()

  const startWhatIf = () => {
    setWhatIf(structuredClone(lifestyle))
  }

  const clearWhatIf = () => {
    setWhatIf(null)
  }

  const current = computeDashboard(lifestyle)
  const alt = whatIf ? computeDashboard(whatIf) : null
  const currency = lifestyle.config.currency

  const updateAltIncome = (value: number) => {
    if (!whatIf) return
    setWhatIf({
      ...whatIf,
      config: { ...whatIf.config, monthlyNetIncome: value, preset: 'custom' },
    })
  }

  const updateAltRent = (value: number) => {
    if (!whatIf) return
    setWhatIf({
      ...whatIf,
      config: { ...whatIf.config, preset: 'custom' },
      categories: whatIf.categories.map((cat) => {
        if (cat.id !== 'housing') return cat
        return {
          ...cat,
          items: cat.items.map((item) =>
            item.id === 'rent_mortgage'
              ? { ...item, amount: value, period: 'monthly', enabled: true }
              : item,
          ),
        }
      }),
    })
  }

  const altRent =
    whatIf?.categories
      .find((c) => c.id === 'housing')
      ?.items.find((i) => i.id === 'rent_mortgage')?.amount ?? 0

  return (
    <section className="panel no-print" aria-labelledby="whatif-heading">
      <h2 id="whatif-heading">What-if</h2>
      <p className="muted">
        Compare an alternate scenario against your current lifestyle. Applying
        the alternate always asks for confirmation and never overwrites silently.
      </p>

      {!whatIf ? (
        <button type="button" className="btn" onClick={startWhatIf}>
          Start what-if from current
        </button>
      ) : (
        <div className="stack">
          <div className="row">
            <div className="field">
              <label htmlFor="whatif-income">Alternate monthly net income</label>
              <input
                id="whatif-income"
                type="number"
                min={0}
                value={whatIf.config.monthlyNetIncome}
                onChange={(e) => updateAltIncome(Number(e.target.value) || 0)}
              />
            </div>
            <div className="field">
              <label htmlFor="whatif-rent">Alternate rent / mortgage</label>
              <input
                id="whatif-rent"
                type="number"
                min={0}
                value={altRent}
                onChange={(e) => updateAltRent(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          {alt ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Current</th>
                  <th>What-if</th>
                  <th>Delta</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ['Monthly expenses', current.monthlyExpenses, alt.monthlyExpenses],
                    ['Monthly balance', current.monthlyBalance, alt.monthlyBalance],
                    [
                      'Required net + savings',
                      current.requiredNetMonthly,
                      alt.requiredNetMonthly,
                    ],
                  ] as const
                ).map(([label, a, b]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{formatMoney(a, currency)}</td>
                    <td>{formatMoney(b, currency)}</td>
                    <td className={b - a < 0 ? 'positive' : b - a > 0 ? 'negative' : ''}>
                      {formatMoney(b - a, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}

          <div className="row">
            <button type="button" className="btn" onClick={applyWhatIfAsCurrent}>
              Apply what-if as current…
            </button>
            <button type="button" className="btn btn-secondary" onClick={clearWhatIf}>
              Discard what-if
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
