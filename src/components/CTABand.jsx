import { Link } from 'react-router-dom'
import { company } from '../data/siteConfig'
import Icon from './Icon'
import Reveal from './Reveal'
import './CTABand.css'

/** Conversion band reused at the bottom of most pages. */
export default function CTABand({
  title = 'Ready to discuss your closure requirement?',
  text = 'Send us your specification and our team will respond with options, samples and a quote.',
}) {
  const wa = `https://wa.me/${company.whatsapp}`
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal className="cta-band__box">
          <div className="cta-band__copy">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Request a Quote <Icon name="arrow" size={18} />
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--light btn--lg">
              <Icon name="whatsapp" size={20} /> WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
