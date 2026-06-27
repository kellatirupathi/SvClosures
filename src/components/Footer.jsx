import { Link } from 'react-router-dom'
import { company, industriesServed } from '../data/siteConfig'
import Icon from './Icon'
import './Footer.css'

export default function Footer() {
  const year = 2026 // build year; update annually

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <div className="brand brand--footer">
            <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="#16365c" />
              <circle cx="20" cy="20" r="11" fill="none" stroke="var(--amber-500)" strokeWidth="3.4" />
              <circle cx="20" cy="20" r="4" fill="var(--amber-500)" />
            </svg>
            <span className="brand__text" style={{ color: '#fff' }}>
              <strong style={{ color: '#fff' }}>Sv</strong> Closures
            </span>
          </div>
          <p className="footer__pitch">{company.shortPitch}</p>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Explore</h4>
          <ul className="footer__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/capabilities">Capabilities</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Industries</h4>
          <ul className="footer__links">
            {industriesServed.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Get in Touch</h4>
          <ul className="footer__contact">
            <li>
              <Icon name="pin" size={18} />
              <span>{company.address}</span>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {year} {company.legalName}. All rights reserved.</span>
          <span className="footer__meta">{company.city}, {company.state} · {company.country}</span>
        </div>
      </div>
    </footer>
  )
}
