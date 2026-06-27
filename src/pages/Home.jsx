import { Link } from 'react-router-dom'
import { company, stats, strengths, products, industriesServed, images } from '../data/siteConfig'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import Thumb from '../components/Thumb'
import CTABand from '../components/CTABand'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="hero__badge">
              <span className="hero__dot" /> Manufacturing in {company.city}, {company.state}
            </span>
            <h1>
              Precision <span className="hero__hl">Closures</span> &amp;
              Sealing Solutions for Industry
            </h1>
            <p className="lead">{company.shortPitch}</p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--primary btn--lg">
                View Products <Icon name="arrow" size={18} />
              </Link>
              <Link to="/contact" className="btn btn--ghost btn--lg">
                Request a Quote
              </Link>
            </div>
            <ul className="hero__trust">
              <li><Icon name="check" size={18} /> Food &amp; pharma-grade materials</li>
              <li><Icon name="check" size={18} /> High-volume capacity</li>
              <li><Icon name="check" size={18} /> Dependable on-time supply</li>
            </ul>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__card hero__card--main">
              <Thumb label="Precision Closures" image={images.heroProduct} ratio="1 / 1" priority />
            </div>
            <div className="hero__card hero__card--float hero__card--a">
              <Icon name="quality" size={26} />
              <div>
                <strong>Quality Assured</strong>
                <span>QC at every stage</span>
              </div>
            </div>
            <div className="hero__card hero__card--float hero__card--b">
              <Icon name="capacity" size={26} />
              <div>
                <strong>500M+ / year</strong>
                <span>Production capacity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <Reveal className="stat" key={s.label} delay={i * 80}>
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Strengths ---------------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Why Sv Closures</span>
            <h2>Built for reliable, high-volume B2B supply</h2>
            <p>
              We pair precision manufacturing with disciplined quality control so your
              packaging line gets a consistent, dependable closure every single time.
            </p>
          </Reveal>
          <div className="grid grid-4">
            {strengths.map((s, i) => (
              <Reveal className="card feature" key={s.title} delay={i * 70}>
                <span className="feature__icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Products preview ---------------- */}
      <section className="section section--soft">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <span className="eyebrow">What we make</span>
              <h2>Our closure range</h2>
            </div>
            <Link to="/products" className="btn btn--ghost">
              All products <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
          <div className="grid grid-3">
            {products.slice(0, 6).map((p, i) => (
              <Reveal className="card product-card" key={p.id} delay={(i % 3) * 70}>
                <Thumb label={p.name} category={p.industries[0]} image={p.image} />
                <div className="product-card__body">
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <Link to="/products" className="product-card__link">
                    Learn more <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Industries ---------------- */}
      <section className="section industries">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Sectors we serve</span>
            <h2>Trusted across industries</h2>
            <p>Our closures meet the material, safety and volume demands of these sectors.</p>
          </Reveal>
          <Reveal className="industries__list">
            {industriesServed.map((ind) => (
              <span className="industries__chip" key={ind}>
                <Icon name="check" size={16} /> {ind}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  )
}
