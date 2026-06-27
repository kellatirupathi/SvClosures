import { capabilities, qcSteps, stats, images } from '../data/siteConfig'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Thumb from '../components/Thumb'
import Icon from '../components/Icon'
import CTABand from '../components/CTABand'
import './pages.css'

const capIcons = ['gear', 'factory', 'quality', 'layers', 'capacity', 'precision']

export default function Capabilities() {
  return (
    <>
      <PageHeader
        image={images.productionLine}
        crumb="Capabilities"
        eyebrow="Manufacturing Capabilities"
        title="The machinery, process & people behind every closure"
        subtitle="Modern moulding, in-house tooling and disciplined quality control combine to deliver closures that perform — at the volumes B2B clients need."
      />

      {/* Capability grid */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">What we do in-house</span>
            <h2>End-to-end manufacturing capability</h2>
            <p>From raw resin to finished, inspected closures — we control the process that protects your product.</p>
          </Reveal>
          <div className="grid grid-3">
            {capabilities.map((c, i) => (
              <Reveal className="card cap-card" key={c.title} delay={(i % 3) * 70}>
                <span className="cap-card__icon"><Icon name={capIcons[i % capIcons.length]} size={24} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Production capacity split */}
      <section className="section section--soft">
        <div className="container split split--reverse">
          <Reveal className="prose">
            <span className="eyebrow">Production capacity</span>
            <h2>Built to handle large, repeat orders</h2>
            <p>
              Multiple moulding lines and high-cavity tooling let us run large volumes
              without sacrificing consistency. Disciplined planning and inventory mean
              your repeat orders ship on schedule, every time.
            </p>
            <div className="capacity-stats">
              {stats.map((s) => (
                <div className="capacity-stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <div className="media-frame">
              <Thumb label="High-Volume Production Line" image={images.productionLine} ratio="4 / 3" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quality control process timeline */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Quality control</span>
            <h2>Quality checked at every stage</h2>
            <p>A documented, traceable QC process catches issues before they ever reach your line.</p>
          </Reveal>
          <div className="timeline">
            {qcSteps.map((q, i) => (
              <Reveal className="timeline-step" key={q.step} delay={i * 70}>
                <span className="timeline-step__num">{q.step}</span>
                <div>
                  <h3>{q.title}</h3>
                  <p>{q.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Put our capacity to work" text="Tell us your volumes and timelines — we'll show you how we'll keep your line supplied." />
    </>
  )
}
