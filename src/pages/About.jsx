import { company, stats, certifications, industriesServed, images } from '../data/siteConfig'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Thumb from '../components/Thumb'
import Icon from '../components/Icon'
import CTABand from '../components/CTABand'
import './pages.css'

export default function About() {
  return (
    <>
      <PageHeader
        image={images.facility}
        crumb="About"
        eyebrow="About Sv Closures"
        title="A closures manufacturer built on precision and trust"
        subtitle={`Based in ${company.city}, we supply dependable sealing solutions to B2B clients who can't afford a leak, a recall or a stalled production line.`}
      />

      {/* Story */}
      <section className="section">
        <div className="container split">
          <Reveal className="prose">
            <span className="eyebrow">Our story</span>
            <h2>Closures done right, at scale</h2>
            <p>
              Sv Closures was founded to give manufacturers a closures partner they
              could rely on — one that treats sealing as the precision-engineering
              discipline it is. Every cap and liner we make has one job: to protect
              the product inside, batch after batch.
            </p>
            <p>
              Over the years we have grown our capacity and tightened our process,
              earning the trust of clients across pharma, food, beverage and
              industrial sectors who value consistency and on-time delivery.
            </p>
            <ul className="check-list">
              <li><Icon name="check" size={18} /> Consistent quality across long production runs</li>
              <li><Icon name="check" size={18} /> Food-grade and pharma-grade material expertise</li>
              <li><Icon name="check" size={18} /> A partner who delivers on commitments</li>
            </ul>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <div className="media-frame">
              <Thumb label="Our Manufacturing Facility" image={images.facility} ratio="4 / 3" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats strip */}
      <section className="section section--navy">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">By the numbers</span>
            <h2>Capacity you can plan around</h2>
          </Reveal>
          <div className="grid grid-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 70} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2.4rem', color: 'var(--amber-500)', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ color: '#b8c6d6', marginTop: '0.5rem' }}>{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="section">
        <div className="container grid grid-2">
          <Reveal className="card cap-card">
            <span className="cap-card__icon"><Icon name="precision" size={24} /></span>
            <h3>Our Mission</h3>
            <p>
              To manufacture closures of uncompromising quality and supply them
              reliably, so our clients can package their products with total
              confidence.
            </p>
          </Reveal>
          <Reveal className="card cap-card" delay={100}>
            <span className="cap-card__icon"><Icon name="layers" size={24} /></span>
            <h3>Our Vision</h3>
            <p>
              To be the closures partner of choice for manufacturers across India —
              recognised for precision, integrity and dependable service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Certifications */}
      <section className="section section--soft">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Quality standards</span>
            <h2>Certifications &amp; compliance</h2>
            <p>We manufacture to recognised quality and material-safety standards. <em>(Team: confirm exact certifications with the POC during Discovery.)</em></p>
          </Reveal>
          <div className="grid grid-3">
            {certifications.map((c, i) => (
              <Reveal className="card cap-card" key={c.name} delay={i * 80}>
                <span className="cap-card__icon"><Icon name="quality" size={24} /></span>
                <h3>{c.name}</h3>
                <p>{c.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Who we serve</span>
            <h2>Industries that rely on us</h2>
          </Reveal>
          <Reveal className="industries__list" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'center' }}>
            {industriesServed.map((ind) => (
              <span className="chip" key={ind} style={{ padding: '0.6rem 1.1rem', fontSize: '0.9rem' }}>{ind}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  )
}
