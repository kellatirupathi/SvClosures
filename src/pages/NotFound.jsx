import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', paddingBlock: 'clamp(80px,12vw,140px)' }}>
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="eyebrow">404</span>
        <h1 style={{ marginBottom: '0.6rem' }}>Page not found</h1>
        <p style={{ marginBottom: '1.8rem' }}>
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link to="/" className="btn btn--primary btn--lg">
          Back to home <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  )
}
