import { Link } from 'react-router-dom'
import './PageHeader.css'

/** Reusable hero band shown at the top of inner pages. */
export default function PageHeader({ eyebrow, title, subtitle, crumb, image }) {
  return (
    <section className={`page-header ${image ? 'page-header--img' : ''}`}>
      {image && (
        <div
          className="page-header__photo"
          style={{ backgroundImage: `url(${image})` }}
          aria-hidden="true"
        />
      )}
      <div className="page-header__glow" aria-hidden="true" />
      <div className="container page-header__inner">
        {crumb && (
          <nav className="page-header__crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{crumb}</span>
          </nav>
        )}
        {eyebrow && <span className="eyebrow page-header__eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p className="page-header__sub">{subtitle}</p>}
      </div>
    </section>
  )
}
