import { useState } from 'react'
import { company } from '../data/siteConfig'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import './pages.css'
import './Contact.css'

const initial = { company: '', name: '', email: '', phone: '', requirement: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const formAction = `https://formspree.io/f/${company.formspreeId}`
  const isConfigured = company.formspreeId && company.formspreeId !== 'YOUR_FORM_ID'

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.company.trim()) e.company = 'Company name is required'
    if (!form.name.trim()) e.name = 'Contact person is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.requirement.trim()) e.requirement = 'Please tell us your requirement'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    // If Formspree isn't configured yet, don't pretend to send.
    if (!isConfigured) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(formAction, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })
      if (res.ok) {
        setStatus('success')
        setForm(initial)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapsQuery)}&output=embed`
  const waHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `Hello ${company.name}, I'd like to enquire about your closures.`
  )}`

  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Contact Us"
        title="Let's talk about your closure requirement"
        subtitle="Send us your specification and our team will respond promptly with options, samples and a quote."
      />

      <section className="section">
        <div className="container contact__grid">
          {/* Left: info + actions */}
          <Reveal className="contact__info">
            <h2>Get in touch</h2>
            <p>Reach us directly, or send the form and we'll come back to you quickly.</p>

            <ul className="contact__list">
              <li>
                <span className="contact__ic"><Icon name="pin" size={20} /></span>
                <div>
                  <strong>Visit us</strong>
                  <span>{company.address}</span>
                </div>
              </li>
              <li>
                <span className="contact__ic"><Icon name="phone" size={20} /></span>
                <div>
                  <strong>Call us</strong>
                  <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact__ic"><Icon name="mail" size={20} /></span>
                <div>
                  <strong>Email us</strong>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </li>
            </ul>

            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn contact__wa">
              <Icon name="whatsapp" size={20} /> Chat on WhatsApp
            </a>
          </Reveal>

          {/* Right: form */}
          <Reveal className="contact__form-wrap" delay={120}>
            {status === 'success' ? (
              <div className="contact__success" role="status">
                <span className="contact__success-ic"><Icon name="check" size={34} /></span>
                <h3>Thank you — message sent!</h3>
                <p>We've received your enquiry and will get back to you shortly.</p>
                <button className="btn btn--ghost" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} action={formAction} method="POST" noValidate>
                <h3>Send an enquiry</h3>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="company">Company name *</label>
                    <input id="company" name="company" value={form.company} onChange={update}
                      className={errors.company ? 'has-error' : ''} placeholder="Your company" />
                    {errors.company && <span className="field__err">{errors.company}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="name">Contact person *</label>
                    <input id="name" name="name" value={form.name} onChange={update}
                      className={errors.name ? 'has-error' : ''} placeholder="Your name" />
                    {errors.name && <span className="field__err">{errors.name}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="email">Email *</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={update}
                      className={errors.email ? 'has-error' : ''} placeholder="you@company.com" />
                    {errors.email && <span className="field__err">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" value={form.phone} onChange={update} placeholder="+91 ..." />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="requirement">Requirement *</label>
                  <input id="requirement" name="requirement" value={form.requirement} onChange={update}
                    className={errors.requirement ? 'has-error' : ''}
                    placeholder="e.g. 28mm PP screw caps, food-grade, 1,00,000 units" />
                  {errors.requirement && <span className="field__err">{errors.requirement}</span>}
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" value={form.message} onChange={update}
                    placeholder="Any additional details, specifications or timelines" />
                </div>

                {/* honeypot for spam bots */}
                <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" style={{ display: 'none' }} />

                <button className="btn btn--primary btn--lg contact__submit" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  {status !== 'sending' && <Icon name="arrow" size={18} />}
                </button>

                {status === 'error' && (
                  <p className="contact__form-err">
                    {isConfigured
                      ? 'Something went wrong sending your message. Please try again or email us directly.'
                      : 'Form not yet connected. Add your Formspree ID in siteConfig.js, or email us directly in the meantime.'}
                  </p>
                )}
                <p className="contact__hint">* required fields. We typically respond within one business day.</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="contact__map-section">
        <div className="contact__map">
          <iframe
            title={`${company.name} location map`}
            src={mapsSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  )
}
