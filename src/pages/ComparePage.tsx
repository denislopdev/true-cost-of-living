import { useEffect, useMemo, useState } from 'react'
import { getCompareCities, getVerifiedRent } from '../data/cities'
import { useApp } from '../context/AppContext'
import {
  categoryMonthly,
  formatMoney,
  totalMonthlyExpenses,
} from '../lib/calculations'
import { convertCurrency } from '../lib/currency'
import type { CurrencyCode, LifestyleState } from '../types'

export function ComparePage() {
  const { lifestyle, replaceLifestyle, fxRates, settings, setSettings } = useApp()
  const cities = useMemo(() => getCompareCities(), [])
  const [leftId, setLeftId] = useState('edmonton')
  const [rightId, setRightId] = useState('vancouver')
  const [rightLifestyle, setRightLifestyle] = useState<LifestyleState>(() =>
    structuredClone(lifestyle),
  )

  useEffect(() => {
    document.title = 'Compare Cities | True Cost of Living'
  }, [])

  const rightCity = cities.find((c) => c.id === rightId)!

  const copyLifestyleToRight = () => {
    const next = structuredClone(lifestyle)
    next.config.city = rightCity.name
    next.config.country = rightCity.country || next.config.country
    next.config.currency = rightCity.currency
    next.config.preset = 'custom'
    setRightLifestyle(next)
  }

  const applyVerifiedRent = (side: 'left' | 'right', cityId: string) => {
    const ref = getVerifiedRent(cityId)
    if (!ref) {
      window.alert('No verified rent reference for this city. Enter your own estimate.')
      return
    }
    const apply = (state: LifestyleState): LifestyleState => ({
      ...state,
      config: { ...state.config, preset: 'custom' },
      categories: state.categories.map((cat) => {
        if (cat.id !== 'housing') return cat
        return {
          ...cat,
          items: cat.items.map((item) =>
            item.id === 'rent_mortgage'
              ? {
                  ...item,
                  amount: ref.amount,
                  period: 'monthly',
                  enabled: true,
                  notes: `${ref.qualifications} Source: ${ref.sourceUrl}`,
                }
              : item,
          ),
        }
      }),
    })

    if (side === 'left') replaceLifestyle(apply(lifestyle))
    else setRightLifestyle(apply(rightLifestyle))
  }

  const leftTotal = totalMonthlyExpenses(lifestyle.categories)
  const rightTotalNative = totalMonthlyExpenses(rightLifestyle.categories)
  const rightTotalInLeft = convertCurrency(
    rightTotalNative,
    rightLifestyle.config.currency,
    lifestyle.config.currency,
    fxRates,
  )

  return (
    <main className="main">
      <h1 className="page-title">Compare Cities</h1>
      <p className="page-lead">
        Side-by-side lifestyle costs. Verified StatCan asking rents are labeled
        with source and date. Cities without a verified reference require your
        own estimate — nothing is invented.
      </p>

      <section className="panel">
        <h2>FX rates</h2>
        <p className="muted">
          Conversion uses a dated offline snapshot (or your manual rates). No
          live FX API.
        </p>
        <label className="row" style={{ gap: '0.4rem' }}>
          <input
            type="checkbox"
            checked={settings.useManualFx}
            onChange={(e) => setSettings({ useManualFx: e.target.checked })}
          />
          Use manual rates (units per 1 CAD)
        </label>
        {settings.useManualFx ? (
          <div className="row" style={{ marginTop: '0.75rem' }}>
            {(['USD', 'EUR', 'GBP', 'ILS', 'AED', 'JPY'] as CurrencyCode[]).map(
              (code) => (
                <div className="field" key={code}>
                  <label htmlFor={`fx-${code}`}>{code}</label>
                  <input
                    id={`fx-${code}`}
                    type="number"
                    step="0.01"
                    value={settings.manualFxRates[code] ?? fxRates[code]}
                    onChange={(e) =>
                      setSettings({
                        manualFxRates: {
                          ...settings.manualFxRates,
                          [code]: Number(e.target.value) || 0,
                        },
                      })
                    }
                  />
                </div>
              ),
            )}
          </div>
        ) : null}
      </section>

      <div className="grid-2" style={{ marginTop: '1.25rem' }}>
        <CityColumn
          title="Current lifestyle"
          cityId={leftId}
          cities={cities}
          onCityChange={setLeftId}
          lifestyle={lifestyle}
          onApplyRent={() => applyVerifiedRent('left', leftId)}
          totalLabel={formatMoney(leftTotal, lifestyle.config.currency)}
        />
        <CityColumn
          title="Comparison city"
          cityId={rightId}
          cities={cities}
          onCityChange={(id) => {
            setRightId(id)
            const city = cities.find((c) => c.id === id)
            if (city) {
              setRightLifestyle((prev) => ({
                ...prev,
                config: {
                  ...prev.config,
                  city: city.name,
                  country: city.country || prev.config.country,
                  currency: city.currency,
                },
              }))
            }
          }}
          lifestyle={rightLifestyle}
          onApplyRent={() => applyVerifiedRent('right', rightId)}
          onCopyLifestyle={copyLifestyleToRight}
          totalLabel={`${formatMoney(rightTotalNative, rightLifestyle.config.currency)} (${formatMoney(rightTotalInLeft, lifestyle.config.currency)} in ${lifestyle.config.currency})`}
          editable
          onChangeLifestyle={setRightLifestyle}
        />
      </div>
    </main>
  )
}

function CityColumn({
  title,
  cityId,
  cities,
  onCityChange,
  lifestyle,
  onApplyRent,
  onCopyLifestyle,
  totalLabel,
  editable,
  onChangeLifestyle,
}: {
  title: string
  cityId: string
  cities: ReturnType<typeof getCompareCities>
  onCityChange: (id: string) => void
  lifestyle: LifestyleState
  onApplyRent: () => void
  onCopyLifestyle?: () => void
  totalLabel: string
  editable?: boolean
  onChangeLifestyle?: (state: LifestyleState) => void
}) {
  const rent = getVerifiedRent(cityId)
  const city = cities.find((c) => c.id === cityId)!

  return (
    <section className="panel stack">
      <h2 style={{ margin: 0 }}>{title}</h2>
      <div className="field">
        <label htmlFor={`city-select-${title}`}>City</label>
        <select
          id={`city-select-${title}`}
          value={cityId}
          onChange={(e) => onCityChange(e.target.value)}
        >
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
              {c.country ? ` (${c.country})` : ''}
            </option>
          ))}
        </select>
      </div>

      {rent ? (
        <div className="stat">
          <div className="label">Verified 2BR asking rent</div>
          <div className="value">
            {formatMoney(rent.amount, rent.currency)}
          </div>
          <p className="muted" style={{ fontSize: '0.8rem', marginBottom: 0 }}>
            {rent.date} · {rent.qualifications}{' '}
            <a href={rent.sourceUrl} target="_blank" rel="noreferrer">
              Source
            </a>
          </p>
          <button type="button" className="btn btn-ghost" onClick={onApplyRent}>
            Apply verified rent to housing
          </button>
        </div>
      ) : (
        <p className="muted">
          No verified price reference for {city.name}. Enter your own estimate.
        </p>
      )}

      {onCopyLifestyle ? (
        <button type="button" className="btn btn-secondary" onClick={onCopyLifestyle}>
          Copy current lifestyle to this city
        </button>
      ) : null}

      <p>
        <strong>Monthly total:</strong> {totalLabel}
      </p>

      <table className="table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Monthly</th>
          </tr>
        </thead>
        <tbody>
          {lifestyle.categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.label}</td>
              <td>
                {editable && onChangeLifestyle ? (
                  <input
                    type="number"
                    min={0}
                    value={Math.round(categoryMonthly(cat))}
                    aria-label={`${cat.label} monthly`}
                    onChange={(e) => {
                      const amount = Number(e.target.value) || 0
                      onChangeLifestyle(
                        scaleCategoryToMonthly(lifestyle, cat.id, amount),
                      )
                    }}
                  />
                ) : (
                  formatMoney(categoryMonthly(cat), lifestyle.config.currency)
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted" style={{ fontSize: '0.8rem' }}>
        {city.notes}
      </p>
    </section>
  )
}

function scaleCategoryToMonthly(
  lifestyle: LifestyleState,
  categoryId: string,
  monthlyTarget: number,
): LifestyleState {
  return {
    ...lifestyle,
    config: { ...lifestyle.config, preset: 'custom' },
    categories: lifestyle.categories.map((cat) => {
      if (cat.id !== categoryId) return cat
      const active = cat.items.filter(
        (i) => i.enabled && !i.includedElsewhere,
      )
      if (active.length === 0) {
        const first = cat.items[0]
        return {
          ...cat,
          enabled: true,
          items: cat.items.map((i) =>
            i.id === first?.id
              ? { ...i, amount: monthlyTarget, period: 'monthly', enabled: true }
              : i,
          ),
        }
      }
      // Put full amount on first active item; zero others to avoid inventing splits.
      const primaryId = active[0].id
      return {
        ...cat,
        enabled: true,
        items: cat.items.map((i) =>
          i.id === primaryId
            ? { ...i, amount: monthlyTarget, period: 'monthly', enabled: true }
            : active.some((a) => a.id === i.id)
              ? { ...i, amount: 0 }
              : i,
        ),
      }
    }),
  }
}
