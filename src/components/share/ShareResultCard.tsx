import { forwardRef } from 'react'
import type { CurrencyCode } from '../../types'
import { formatMoney } from '../../lib/calculations'
import { CategoryDonut } from '../charts/CategoryDonut'
import { SHARE_CHART_COLORS } from '../charts/chartColors'
import './ShareResultCard.css'

export interface ShareCardData {
  city: string
  country: string
  currency: CurrencyCode | string
  monthlyExpenses: number
  annualExpenses: number
  dailyExpenses?: number
  categoryBreakdown: { id: string; label: string; amount: number; percent: number }[]
  /** Only rendered when includePrivate is true */
  monthlyIncome?: number
  monthlyBalance?: number
}

interface Props {
  data: ShareCardData
  includePrivate?: boolean
  animate?: boolean
  className?: string
}

export const ShareResultCard = forwardRef<HTMLElement, Props>(
  function ShareResultCard(
    { data, includePrivate = false, animate = true, className = '' },
    ref,
  ) {
    const currency = data.currency || 'CAD'
    const money = (n: number) => formatMoney(n, currency)
    const daily =
      data.dailyExpenses ?? (data.monthlyExpenses * 12) / 365

    return (
      <article
        ref={ref}
        className={`share-card ${animate ? 'animate-enter' : ''} ${className}`.trim()}
        aria-label="Shareable result card"
      >
        <header className="share-card-brand">
          <h2 className="share-card-brand-mark">True Cost of Living</h2>
          <p className="share-card-brand-sub">Cost snapshot</p>
        </header>

        <div className="share-card-location">
          <p className="share-card-city">
            {data.city || 'Your city'}
            {data.country ? `, ${data.country}` : ''}
          </p>
          <p className="share-card-meta">{currency} · modeled monthly burn</p>
        </div>

        <div className="share-card-body">
          <div className="share-card-chart">
            <CategoryDonut
              data={data.categoryBreakdown}
              currencyFormat={money}
              height={210}
              solidColors
              animate={animate}
              hideTooltip
            />
            {data.categoryBreakdown.length > 0 ? (
              <div className="share-card-chart-center" aria-hidden="true">
                <span className="label">Monthly</span>
                <span className="value">{money(data.monthlyExpenses)}</span>
              </div>
            ) : null}
          </div>

          <div className="share-card-totals">
            <div className="share-card-total">
              <div className="label">Monthly costs</div>
              <div className="value">{money(data.monthlyExpenses)}</div>
            </div>
            <div className="share-card-total">
              <div className="label">Annual costs</div>
              <div className="value">{money(data.annualExpenses)}</div>
            </div>
            <div className="share-card-total">
              <div className="label">Daily costs</div>
              <div className="value">{money(daily)}</div>
            </div>
            {includePrivate && data.monthlyIncome != null ? (
              <div className="share-card-total private">
                <div className="label">Monthly net income</div>
                <div className="value">{money(data.monthlyIncome)}</div>
              </div>
            ) : null}
            {includePrivate && data.monthlyBalance != null ? (
              <div className="share-card-total private">
                <div className="label">Monthly balance</div>
                <div className="value">{money(data.monthlyBalance)}</div>
              </div>
            ) : null}
          </div>
        </div>

        {data.categoryBreakdown.length > 0 ? (
          <div className="share-card-breakdown" aria-label="Category breakdown">
            {data.categoryBreakdown.map((row, i) => (
              <div
                key={row.id}
                className="share-card-row"
                style={{ animationDelay: `${0.28 + i * 0.05}s` }}
              >
                <span
                  className="share-card-swatch"
                  style={{
                    background: SHARE_CHART_COLORS[i % SHARE_CHART_COLORS.length],
                  }}
                  aria-hidden="true"
                />
                <span className="share-card-row-label">{row.label}</span>
                <span className="share-card-row-amount">{money(row.amount)}</span>
                <span className="share-card-row-pct">{row.percent.toFixed(0)}%</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted" style={{ marginTop: '1rem' }}>
            Add expenses on My Lifestyle to populate this card.
          </p>
        )}

        <footer className="share-card-footer">
          <p>True Cost of Living · Denis Lop</p>
          <p className="share-card-privacy-note">
            {includePrivate ? 'Includes private values' : 'Expenses only'}
          </p>
        </footer>
      </article>
    )
  },
)
