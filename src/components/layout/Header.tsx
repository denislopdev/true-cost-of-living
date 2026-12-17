import { NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import './Header.css'

const links = [
  { to: '/', label: 'My Lifestyle', end: true },
  { to: '/compare', label: 'Compare Cities' },
  { to: '/moving', label: 'Moving Simulator' },
  { to: '/salary', label: 'Salary Calculator' },
  { to: '/time', label: 'My Time' },
  { to: '/share', label: 'Share Card' },
  { to: '/scenarios', label: 'Saved Scenarios' },
]

export function Header() {
  const { settings, setSettings } = useApp()

  return (
    <header className="site-header no-print">
      <div className="site-header-inner">
        <NavLink to="/" className="logo" aria-label="True Cost of Living home">
          <span className="logo-mark">TCOL</span>
          <span className="logo-text">True Cost of Living</span>
        </NavLink>
        <nav className="site-nav" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="btn btn-secondary theme-toggle"
          aria-label={
            settings.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
          onClick={() =>
            setSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
          }
        >
          {settings.theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  )
}
