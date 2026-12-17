import { useEffect, useState } from 'react'
import { Dashboard } from '../components/lifestyle/Dashboard'
import { ExpenseEditor } from '../components/lifestyle/ExpenseEditor'
import { PersonalConfigPanel } from '../components/lifestyle/PersonalConfig'
import { decodeShareHash } from '../lib/share'
import { formatMoney } from '../lib/calculations'
import heroUrl from '../assets/hero.svg'

export function LifestylePage() {
  const [shared, setShared] = useState<ReturnType<typeof decodeShareHash>>(null)

  useEffect(() => {
    document.title = 'My Lifestyle | True Cost of Living'
    setShared(decodeShareHash(window.location.hash))
  }, [])

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroUrl})` }}
        aria-label="True Cost of Living"
      >
        <div className="hero-inner">
          <p className="muted" style={{ color: 'rgba(244,247,249,0.75)', margin: 0 }}>
            Lifestyle simulator
          </p>
          <h1 className="brand-mark">True Cost of Living</h1>
          <p className="hero-tag">
            Model your real monthly burn, compare cities with sourced rent
            references, and see how many hours each expense costs you.
          </p>
          <div className="row no-print">
            <a className="btn" href="#workspace">
              Open my lifestyle
            </a>
            <a className="btn btn-secondary" href="#summary-card" style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}>
              Jump to dashboard
            </a>
          </div>
        </div>
      </section>

      <main className="main" id="workspace">
        {shared ? (
          <aside className="panel" aria-label="Shared result card">
            <h2 style={{ marginTop: 0 }}>Shared result</h2>
            <p className="muted">
              {shared.city}
              {shared.country ? `, ${shared.country}` : ''} ·{' '}
              {shared.currency ?? '—'}
            </p>
            {shared.monthlyExpenses != null ? (
              <p>
                Monthly expenses:{' '}
                <strong>
                  {formatMoney(shared.monthlyExpenses, shared.currency ?? 'CAD')}
                </strong>
              </p>
            ) : null}
            {shared.monthlyNetIncome != null ? (
              <p>
                Shared net income:{' '}
                {formatMoney(shared.monthlyNetIncome, shared.currency ?? 'CAD')}
              </p>
            ) : (
              <p className="muted">Private income values were not included.</p>
            )}
          </aside>
        ) : null}

        <PersonalConfigPanel />
        <div style={{ height: '1.25rem' }} />
        <div className="grid-2">
          <ExpenseEditor />
          <Dashboard />
        </div>
      </main>
    </>
  )
}
