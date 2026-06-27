import { Link } from 'react-router-dom'
import { products, industriesServed } from '../data/siteConfig'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Thumb from '../components/Thumb'
import Icon from '../components/Icon'
import CTABand from '../components/CTABand'
import './pages.css'
import './Products.css'

export default function Products() {
  return (
    <>
      <PageHeader
        crumb="Products"
        eyebrow="Products & Services"
        title="Our range of closures & sealing solutions"
        subtitle="Standard and custom closures engineered for a secure, consistent seal — with the material and safety credentials your sector demands."
      />

      <section className="section">
        <div className="container">
          <div className="products-list">
            {products.map((p, i) => (
              <Reveal className="card product-row" key={p.id} delay={(i % 2) * 90}>
                <div className="product-row__media">
                  <Thumb label={p.name} category={p.industries[0]} image={p.image} ratio="4 / 3" />
                </div>
                <div className="product-row__body">
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>

                  <div className="product-row__specs">
                    <span className="product-row__specs-title">Specifications</span>
                    <ul>
                      {p.specs.map((s) => (
                        <li key={s}><Icon name="check" size={16} /> {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="product-row__tags">
                    {p.industries.map((ind) => (
                      <span className="chip" key={ind}>{ind}</span>
                    ))}
                  </div>

                  <Link to="/contact" className="btn btn--dark product-row__cta">
                    Enquire about {p.name} <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom note */}
      <section className="section section--soft">
        <div className="container split">
          <Reveal className="prose">
            <span className="eyebrow">Need something specific?</span>
            <h2>Custom closures, developed with you</h2>
            <p>
              Don't see an exact match? We develop bespoke closures from concept to
              production — advising on materials, building tooling and prototyping
              until the seal is exactly right for your product.
            </p>
            <ul className="check-list">
              <li><Icon name="check" size={18} /> Material &amp; resin consultation</li>
              <li><Icon name="check" size={18} /> In-house tooling support</li>
              <li><Icon name="check" size={18} /> Prototype-to-production partnership</li>
            </ul>
            <Link to="/contact" className="btn btn--primary" style={{ marginTop: '0.4rem' }}>
              Start a custom enquiry <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <div className="card cap-card" style={{ height: '100%' }}>
              <h3 style={{ marginBottom: '1rem' }}>Sectors we supply</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {industriesServed.map((ind) => (
                  <span className="industries__chip" key={ind} style={{ padding: '0.55rem 1rem' }}>
                    <Icon name="check" size={15} /> {ind}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand title="Send us your specification" text="Share neck size, material and volume — we'll come back with the right closure, samples and pricing." />
    </>
  )
}
