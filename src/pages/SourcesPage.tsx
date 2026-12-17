import { useEffect } from 'react'
import { allCities } from '../data/cities'
import { fxSnapshot } from '../data/fxRates'

export function SourcesPage() {
  useEffect(() => {
    document.title = 'Sources | True Cost of Living'
  }, [])

  const refs = allCities().flatMap((c) =>
    c.references.map((r) => ({ cityId: c.id, ...r })),
  )

  return (
    <main className="main">
      <h1 className="page-title">Sources</h1>
      <p className="page-lead">
        Only labeled, sourced figures are shipped with the app. Everything else
        is user-entered.
      </p>

      <section className="panel">
        <h2>Verified rent references</h2>
        {refs.length === 0 ? (
          <p>No references loaded.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>City</th>
                <th>Amount</th>
                <th>Period / date</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {refs.map((r) => (
                <tr key={`${r.cityId}-${r.category}-${r.date}`}>
                  <td>
                    {r.city}
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {r.country}
                    </div>
                  </td>
                  <td>
                    {r.amount} {r.currency}
                  </td>
                  <td>
                    {r.period} · {r.date}
                  </td>
                  <td>
                    {r.qualifications}{' '}
                    <a href={r.sourceUrl} target="_blank" rel="noreferrer">
                      Open source
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="muted">
          Primary release cited:{' '}
          <a
            href="https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm"
            target="_blank"
            rel="noreferrer"
          >
            Statistics Canada Daily — asking rents
          </a>
          .
        </p>
      </section>

      <section className="panel" style={{ marginTop: '1rem' }}>
        <h2>FX snapshot</h2>
        <p>
          As of {fxSnapshot.asOf}. {fxSnapshot.source}. Base {fxSnapshot.base}.
        </p>
      </section>
    </main>
  )
}
