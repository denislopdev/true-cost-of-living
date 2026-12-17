import { CURRENCY_OPTIONS } from '../../lib/currency'
import { PRESET_LABELS } from '../../data/presets'
import { useApp } from '../../context/AppContext'
import type { PresetId } from '../../types'

const PRESETS = Object.keys(PRESET_LABELS) as PresetId[]

export function PersonalConfigPanel() {
  const { lifestyle, setConfig, applyLifestylePreset } = useApp()
  const { config } = lifestyle

  return (
    <section className="panel animate-in" aria-labelledby="config-heading">
      <h2 id="config-heading">Personal setup</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        Choose a starting preset, then edit every field. Presets are editable
        estimates — not market guarantees.
      </p>

      <div className="chip-row no-print" role="group" aria-label="Lifestyle presets">
        {PRESETS.map((id) => (
          <button
            key={id}
            type="button"
            className="chip"
            aria-pressed={config.preset === id}
            onClick={() => applyLifestylePreset(id)}
          >
            {PRESET_LABELS[id]}
          </button>
        ))}
      </div>

      <div className="row" style={{ marginTop: '1rem' }}>
        <div className="field">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            value={config.country}
            onChange={(e) => setConfig({ country: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            value={config.city}
            onChange={(e) => setConfig({ city: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="currency">Currency</label>
          <select
            id="currency"
            value={config.currency}
            onChange={(e) =>
              setConfig({ currency: e.target.value as typeof config.currency })
            }
          >
            {CURRENCY_OPTIONS.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="adults">Adults</label>
          <input
            id="adults"
            type="number"
            min={1}
            step={1}
            value={config.adults}
            onChange={(e) => setConfig({ adults: Number(e.target.value) || 0 })}
          />
        </div>
        <div className="field">
          <label htmlFor="children">Children</label>
          <input
            id="children"
            type="number"
            min={0}
            step={1}
            value={config.children}
            onChange={(e) =>
              setConfig({ children: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="income">Monthly net income</label>
          <input
            id="income"
            type="number"
            min={0}
            step={50}
            value={config.monthlyNetIncome}
            onChange={(e) =>
              setConfig({ monthlyNetIncome: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="hours">Weekly work hours</label>
          <input
            id="hours"
            type="number"
            min={0}
            step={1}
            value={config.weeklyHours}
            onChange={(e) =>
              setConfig({ weeklyHours: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="savings">Monthly savings goal</label>
          <input
            id="savings"
            type="number"
            min={0}
            step={50}
            value={config.savingsGoalMonthly}
            onChange={(e) =>
              setConfig({ savingsGoalMonthly: Number(e.target.value) || 0 })
            }
          />
        </div>
      </div>
    </section>
  )
}
