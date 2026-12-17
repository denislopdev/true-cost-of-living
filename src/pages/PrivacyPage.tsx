import { useEffect } from 'react'
import { useApp } from '../context/AppContext'

export function PrivacyPage() {
  const { settings, setSettings } = useApp()

  useEffect(() => {
    document.title = 'Privacy | True Cost of Living'
  }, [])

  return (
    <main className="main">
      <h1 className="page-title">Privacy</h1>
      <p className="page-lead">
        True Cost of Living is a static client-side app. Lifestyle data and
        saved scenarios are stored in your browser’s localStorage unless you
        export or share them.
      </p>
      <section className="panel stack">
        <p>
          Share links and the shareable result card omit income, balance, and
          household details by default. Opting in on the Share Card page (or
          choosing “Share with private values”) includes those fields in the
          card, PNG, and URL hash — treat that output as sensitive.
        </p>
        <p>
          Optional analytics: only if you configure a privacy-friendly script
          URL below. Nothing is loaded by default, and no fake visitor stats are
          shown.
        </p>
        <div className="field">
          <label htmlFor="analytics">Analytics script URL (optional)</label>
          <input
            id="analytics"
            type="url"
            placeholder="https://…"
            value={settings.analyticsScriptUrl ?? ''}
            onChange={(e) =>
              setSettings({
                analyticsScriptUrl: e.target.value.trim() || undefined,
              })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="bmac">Buy Me a Coffee URL (optional)</label>
          <input
            id="bmac"
            type="url"
            placeholder="https://buymeacoffee.com/…"
            value={settings.buyMeACoffeeUrl ?? ''}
            onChange={(e) =>
              setSettings({
                buyMeACoffeeUrl: e.target.value.trim() || undefined,
              })
            }
          />
        </div>
      </section>
    </main>
  )
}
