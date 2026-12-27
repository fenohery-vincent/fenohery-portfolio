import { Mail, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { SiGmail } from 'react-icons/si'
import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import { contact } from '../data/contact'
import './Contact.css'

const items = [
  {
    label: contact.email,
    href: contact.email && `mailto:${contact.email}`,
    icon: contact.email.endsWith('@gmail.com') ? SiGmail : Mail,
    color: '#ea4335',
  },
  {
    label: 'LinkedIn',
    href: contact.linkedin,
    icon: FaLinkedin,
    color: '#0a66c2',
  },
  {
    label: 'GitHub',
    href: contact.github,
    icon: FaGithub,
    color: 'var(--text)',
  },
  {
    label: 'Instagram',
    href: contact.instagram,
    icon: FaInstagram,
    color: '#e4405f',
  },
  {
    label: contact.phone,
    href: contact.phone && `tel:${contact.phone.replace(/\s/g, '')}`,
    icon: Phone,
    color: 'var(--violet)',
  },
]

function Contact() {
  return (
    <section id="contact" className="container section contact">
      <Reveal>
        <p className="section-label">Let's Connect</p>
        <h2 className="section-title">Get in Touch</h2>
        <p className="text-muted">
          Have a question or an opportunity? Send me a message.
        </p>

        <ul className="contact-list">
          {items
            .filter((item) => item.label && item.href)
            .map(({ label, href, icon: Icon, color }) => (
              <li key={label}>
                <a
                  className="contact-pill"
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Icon size={20} color={color} aria-hidden="true" />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          {contact.location && (
            <li className="contact-place">
              <span className="contact-icon">
                <MapPin size={20} aria-hidden="true" />
              </span>
              {contact.location}
            </li>
          )}
        </ul>
      </Reveal>

      <Reveal delay={0.15}>
        <ContactForm />
      </Reveal>
    </section>
  )
}

export default Contact
