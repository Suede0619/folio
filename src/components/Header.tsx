import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { disciplines } from '../data/projects'
import { asset } from '../lib/meta'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="wordmark" aria-label="Stuart Paul — home">
          Stuart Paul <em>— Suede</em>
        </Link>

        <button
          className={`menu-toggle ${open ? 'open' : ''}`}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <i /> <i /> <i />
        </button>

        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main">
          <div className="nav-dropdown">
            <NavLink to="/work/ai" className="nav-link" onClick={(e) => e.preventDefault()}>
              Work ▾
            </NavLink>
            <div className="dropdown-panel">
              {disciplines.map((d) => (
                <Link key={d.id} to={d.path} className="dropdown-item">
                  <strong>{d.name}</strong>
                  <span>{d.tagline}</span>
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <a className="nav-link" href={asset('Stuart-Paul-Resume-2026.pdf')} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <a className="nav-link" href="mailto:stuart.paul@nrvana.com">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
