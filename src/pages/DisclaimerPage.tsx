import { useEffect } from 'react'

export function DisclaimerPage() {
  useEffect(() => {
    document.title = 'Disclaimer | True Cost of Living'
  }, [])

  return (
    <main className="main">
      <h1 className="page-title">Disclaimer</h1>
      <section className="panel stack">
        <p>
          True Cost of Living is an educational lifestyle calculator created by
          Denis Lop. It does not provide financial, tax, legal, or housing
          advice.
        </p>
        <p>
          Outputs depend on the numbers you enter. Preset values are editable
          starting points, not claims about what life costs in a city.
        </p>
        <p>
          Verified reference figures (such as StatCan asking rents) are labeled
          with source, date, and qualifications. Asking rents are not the same
          as signed lease rents. Always verify current local conditions.
        </p>
        <p>
          This tool does not guarantee comfort, affordability, or financial
          outcomes.
        </p>
      </section>
    </main>
  )
}
