import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { company } from '../data/siteConfig'
import Icon from './Icon'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={`${company.name} home`}>
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="38" height="38">
              <circle cx="20" cy="20" r="18" fill="var(--navy-800)" />
              <circle cx="20" cy="20" r="11" fill="none" stroke="var(--amber-500)" strokeWidth="3.4" />
              <circle cx="20" cy="20" r="4" fill="var(--amber-500)" />
            </svg>
          </span>
          <span className="brand__text">
            <strong>Sv</strong> Closures
          </span>
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>
            Request a Quote
          </Link>
        </nav>

        <button
          className="nav__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>
      {open && <div className="nav__backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  )
}
