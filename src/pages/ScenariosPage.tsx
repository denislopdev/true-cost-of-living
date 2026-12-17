import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { downloadText, lifestyleToCsv } from '../lib/export'

export function ScenariosPage() {
  const {
    scenarios,
    saveScenario,
    renameScenario,
    duplicateScenario,
    deleteScenario,
    loadScenario,
    lifestyle,
  } = useApp()
  const [name, setName] = useState('')

  useEffect(() => {
    document.title = 'Saved Scenarios | True Cost of Living'
  }, [])

  return (
    <main className="main">
      <h1 className="page-title">Saved Scenarios</h1>
      <p className="page-lead">
        Scenarios stay in this browser via localStorage. Export CSV anytime, or
        open the dedicated share card for a PNG-ready diagram.
      </p>

      <section className="panel row">
        <div className="field" style={{ flex: 2 }}>
          <label htmlFor="scenario-name">New scenario name</label>
          <input
            id="scenario-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`${lifestyle.config.city} plan`}
          />
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => {
            saveScenario(name || `${lifestyle.config.city} plan`)
            setName('')
          }}
        >
          Save current lifestyle
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() =>
            downloadText(
              'tcol-current.csv',
              lifestyleToCsv(lifestyle),
              'text/csv;charset=utf-8',
            )
          }
        >
          Export current CSV
        </button>
        <Link className="btn btn-secondary" to="/share">
          Open shareable card
        </Link>
      </section>

      <section style={{ marginTop: '1.25rem' }}>
        {scenarios.length === 0 ? (
          <p className="muted">No saved scenarios yet.</p>
        ) : (
          <table className="table panel" style={{ padding: '0.5rem 1rem' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{new Date(s.updatedAt).toLocaleString()}</td>
                  <td>
                    <div className="row">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => loadScenario(s.id)}
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          const next = window.prompt('Rename scenario', s.name)
                          if (next) renameScenario(s.id, next)
                        }}
                      >
                        Rename
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => duplicateScenario(s.id)}
                      >
                        Duplicate
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => deleteScenario(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  )
}
