import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site } from '../data/siteData.js'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/#emi-calculator', label: 'EMI Calculator' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/' && !location.hash
    if (to === '/#emi-calculator') {
      return location.pathname === '/' && location.hash === '#emi-calculator'
    }
    if (to === '/projects') {
      return location.pathname.startsWith('/projects')
    }
    return location.pathname === to
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header__inner">
          <Link className="logo-pill" to="/" aria-label={`${site.name} ${site.city} — home`}>
            <img src={site.logo} alt={`${site.name} ${site.city} logo`} />
          </Link>

          <button
            type="button"
            className="menu-button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`menu-button__bars${open ? ' is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <nav id="site-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav__link${isActive(item.to) ? ' nav__link--active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link className="btn btn--gold btn--pill nav__cta" to="/contact" onClick={() => setOpen(false)}>
              Schedule a Visit
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
