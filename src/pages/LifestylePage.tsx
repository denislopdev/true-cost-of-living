import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Dashboard } from '../components/lifestyle/Dashboard'
import { ExpenseEditor } from '../components/lifestyle/ExpenseEditor'
import { PersonalConfigPanel } from '../components/lifestyle/PersonalConfig'
import { ShareResultCard } from '../components/share/ShareResultCard'
import { decodeShareHash } from '../lib/share'
import type { SharePayload } from '../lib/share'
import heroUrl from '../assets/hero.svg'

function sharedToCardData(shared: SharePayload) {
  const monthly = shared.monthlyExpenses ?? 0
  const categories = (shared.categories ?? [])
    .filter((c) => c.monthly > 0)
    .map((c) => ({
      id: c.id,
      label: c.label,
      amount: c.monthly,
      percent: monthly > 0 ? (c.monthly / monthly) * 100 : 0,
    }))

  return {
    city: shared.city ?? 'Shared city',
    country: shared.country ?? '',
    currency: shared.currency ?? 'CAD',
    monthlyExpenses: monthly,
    annualExpenses: monthly * 12,
    dailyExpenses: (monthly * 12) / 365,
    categoryBreakdown: categories,
    monthlyIncome: shared.monthlyNetIncome,
    monthlyBalance:
      shared.monthlyNetIncome != null
        ? shared.monthlyNetIncome - monthly
        : undefined,
  }
}

export function LifestylePage() {
  const [shared, setShared] = useState<SharePayload | null>(null)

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
            <Link
              className="btn btn-secondary"
              to="/share"
              style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}
            >
              Share card
            </Link>
          </div>
        </div>
      </section>

      <main className="main" id="workspace">
        {shared ? (
          <section style={{ marginBottom: '1.75rem' }} aria-label="Shared result card">
            <div className="row" style={{ marginBottom: '0.85rem', justifyContent: 'space-between' }}>
              <h2 className="page-title" style={{ fontSize: '1.5rem', margin: 0 }}>
                Shared result
              </h2>
              <Link className="btn btn-ghost" to="/share">
                Open share studio
              </Link>
            </div>
            <ShareResultCard
              data={sharedToCardData(shared)}
              includePrivate={shared.monthlyNetIncome != null}
              animate
            />
          </section>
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
