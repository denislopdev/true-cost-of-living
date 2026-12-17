import { useApp } from '../../context/AppContext'
import { categoryMonthly, formatMoney } from '../../lib/calculations'
import type { ExpenseCategory, ExpenseItem, Period } from '../../types'

const PERIODS: Period[] = ['daily', 'weekly', 'monthly', 'annual']

export function ExpenseEditor() {
  const { lifestyle, updateCategory } = useApp()
  const currency = lifestyle.config.currency

  const patchItem = (
    category: ExpenseCategory,
    itemId: string,
    patch: Partial<ExpenseItem>,
  ) => {
    updateCategory({
      ...category,
      items: category.items.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item,
      ),
    })
  }

  return (
    <section className="stack animate-in-delay" aria-labelledby="expenses-heading">
      <div>
        <h2 id="expenses-heading" className="page-title" style={{ fontSize: '1.5rem' }}>
          Expenses
        </h2>
        <p className="page-lead">
          Toggle categories and line items. Mark utilities or restaurant meals as
          “included elsewhere” when they are already covered by rent or another
          line so they are not double-counted.
        </p>
      </div>

      {lifestyle.categories.map((category) => {
        const monthly = categoryMonthly(category)
        return (
          <article
            key={category.id}
            className={`category-card${category.enabled ? '' : ' disabled'}`}
          >
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0 }}>{category.label}</h3>
              <div className="row">
                <strong>{formatMoney(monthly, currency)}/mo</strong>
                <label className="row" style={{ gap: '0.35rem' }}>
                  <input
                    type="checkbox"
                    checked={category.enabled}
                    onChange={(e) =>
                      updateCategory({ ...category, enabled: e.target.checked })
                    }
                  />
                  <span>Enabled</span>
                </label>
              </div>
            </div>

            {category.items.map((item) => (
              <div className="item-row" key={item.id}>
                <label>
                  <span className="sr-only">{item.label} amount</span>
                  <span style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                    {item.label}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={item.amount}
                    disabled={!category.enabled || !item.enabled}
                    onChange={(e) =>
                      patchItem(category, item.id, {
                        amount: Number(e.target.value) || 0,
                      })
                    }
                    aria-label={`${item.label} amount`}
                  />
                </label>
                <label>
                  <span className="sr-only">{item.label} period</span>
                  <select
                    value={item.period}
                    disabled={!category.enabled || !item.enabled}
                    onChange={(e) =>
                      patchItem(category, item.id, {
                        period: e.target.value as Period,
                      })
                    }
                    aria-label={`${item.label} period`}
                  >
                    {PERIODS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="row" style={{ gap: '0.3rem' }}>
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    disabled={!category.enabled}
                    onChange={(e) =>
                      patchItem(category, item.id, { enabled: e.target.checked })
                    }
                  />
                  <span>On</span>
                </label>
                <label className="row" style={{ gap: '0.3rem' }} title="Exclude from totals">
                  <input
                    type="checkbox"
                    checked={!!item.includedElsewhere}
                    disabled={!category.enabled}
                    onChange={(e) =>
                      patchItem(category, item.id, {
                        includedElsewhere: e.target.checked,
                      })
                    }
                  />
                  <span>Included elsewhere</span>
                </label>
              </div>
            ))}

            {category.id === 'utilities' || category.id === 'food' ? (
              <p className="muted" style={{ marginBottom: 0, fontSize: '0.8rem' }}>
                Tip: if restaurants or utilities are bundled into rent, enable
                “Included elsewhere” on those lines.
              </p>
            ) : null}
          </article>
        )
      })}
    </section>
  )
}
