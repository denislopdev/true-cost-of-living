import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toPng } from 'html-to-image'
import { ShareResultCard } from '../components/share/ShareResultCard'
import { useApp } from '../context/AppContext'
import { categoryMonthly } from '../lib/calculations'
import { downloadDataUrl } from '../lib/export'
import {
  buildSharePayload,
  shareUrl,
} from '../lib/share'

export function SharePage() {
  const { lifestyle, dashboard } = useApp()
  const cardRef = useRef<HTMLElement>(null)
  const [includePrivate, setIncludePrivate] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Share Result Card | True Cost of Living'
  }, [])

  const slug = lifestyle.config.city.toLowerCase().replace(/\s+/g, '-') || 'result'

  const copyShareLink = async () => {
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
    setStatus(
      includePrivate
        ? 'Share link copied (includes income and household details).'
        : 'Share link copied (expenses only — no private income values).',
    )
  }

  const nativeShare = async () => {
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
    const title = `True Cost of Living — ${lifestyle.config.city}`
    const text = includePrivate
      ? `Cost of living snapshot for ${lifestyle.config.city}`
      : `Expense snapshot for ${lifestyle.config.city} (no private income values)`

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
        setStatus('Shared via device share sheet.')
        return
      } catch {
        /* user cancelled or share failed — fall through to clipboard */
      }
    }
    await navigator.clipboard.writeText(url)
    setStatus('Share link copied to clipboard.')
  }

  const savePng = async () => {
    if (!cardRef.current) return
    setBusy(true)
    setStatus(null)
    try {
      // Wait a frame so any in-flight chart paint settles before capture.
      await new Promise((r) => requestAnimationFrame(() => r(null)))
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#f4f7f9',
      })
      downloadDataUrl(`tcol-${slug}-card.png`, dataUrl)
      setStatus(
        includePrivate
          ? 'PNG saved (includes private values shown on the card).'
          : 'PNG saved (expenses only).',
      )
    } catch {
      setStatus('Could not save PNG. Try again or use a screenshot.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="main">
      <h1 className="page-title">Shareable result card</h1>
      <p className="page-lead">
        A dedicated, screenshot-friendly card with your city totals and category
        diagram — ready to save as PNG, pin, or share. Private income values stay
        off the card and out of links unless you opt in.
      </p>

      <section className="panel no-print" aria-label="Share controls">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <label className="row" style={{ gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={includePrivate}
              onChange={(e) => setIncludePrivate(e.target.checked)}
            />
            <span>
              Include private values (income, balance) in card &amp; share link
            </span>
          </label>
          <Link className="btn btn-ghost" to="/">
            Edit lifestyle
          </Link>
        </div>
        <div className="row" style={{ marginTop: '0.85rem' }}>
          <button
            type="button"
            className="btn"
            onClick={savePng}
            disabled={busy}
          >
            {busy ? 'Saving…' : 'Save PNG'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={nativeShare}>
            Share result
          </button>
          <button type="button" className="btn btn-ghost" onClick={copyShareLink}>
            Copy share link
          </button>
        </div>
        {status ? (
          <p className="muted" role="status" style={{ margin: '0.75rem 0 0' }}>
            {status}
          </p>
        ) : (
          <p className="muted" style={{ margin: '0.75rem 0 0', fontSize: '0.9rem' }}>
            Tip: frame the card below for a clean social screenshot. The action
            buttons are outside the PNG.
          </p>
        )}
      </section>

      <section style={{ marginTop: '1.5rem' }} aria-label="Result card preview">
        <ShareResultCard
          ref={cardRef}
          includePrivate={includePrivate}
          data={{
            city: lifestyle.config.city,
            country: lifestyle.config.country,
            currency: lifestyle.config.currency,
            monthlyExpenses: dashboard.monthlyExpenses,
            annualExpenses: dashboard.annualExpenses,
            dailyExpenses: dashboard.dailyExpenses,
            categoryBreakdown: dashboard.categoryBreakdown,
            monthlyIncome: dashboard.monthlyIncome,
            monthlyBalance: dashboard.monthlyBalance,
          }}
        />
      </section>
    </main>
  )
}
