import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import './Footer.css'

const GITHUB = 'https://github.com/denislopdev/true-cost-of-living'

export function Footer() {
  const { settings } = useApp()

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'True Cost of Living',
          text: 'Lifestyle cost calculator by Denis Lop',
          url,
        })
        return
      } catch {
        // fall through to clipboard
      }
    }
    await navigator.clipboard.writeText(url)
    window.alert('Page link copied to clipboard.')
  }

  return (
    <footer className="site-footer no-print">
      <div className="site-footer-inner">
        <p className="footer-credit">
          Created by <strong>Denis Lop</strong>
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Link to="/sources">Sources</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
          <button type="button" className="linkish" onClick={share}>
            Share
          </button>
          {settings.buyMeACoffeeUrl ? (
            <a
              href={settings.buyMeACoffeeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Buy Me a Coffee
            </a>
          ) : null}
        </nav>
        <p className="footer-note muted">
          Offline-first calculator. Reference rents are labeled with sources;
          everything else is your estimate.
        </p>
      </div>
    </footer>
  )
}
