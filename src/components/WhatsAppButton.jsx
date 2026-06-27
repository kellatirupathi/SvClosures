import { company } from '../data/siteConfig'
import Icon from './Icon'
import './WhatsAppButton.css'

/** Floating WhatsApp button for quick B2B queries (fixed bottom-right). */
export default function WhatsAppButton() {
  const text = encodeURIComponent(
    `Hello ${company.name}, I'd like to enquire about your closures and sealing products.`
  )
  const href = `https://wa.me/${company.whatsapp}?text=${text}`

  return (
    <a
      className="wa-fab"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="whatsapp" size={30} />
      <span className="wa-fab__label">Chat with us</span>
    </a>
  )
}
