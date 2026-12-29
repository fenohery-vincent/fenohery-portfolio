import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { contact } from '../data/contact'
import { useLanguage } from '../hooks/language'

const messages = {
  off: {
    en: 'The form is not connected yet. Your message was not sent.',
    fr: 'Le formulaire n’est pas encore connecté. Votre message n’a pas été envoyé.',
  },
  sent: {
    en: 'Thank you! Your message has been sent.',
    fr: 'Merci ! Votre message a été envoyé.',
  },
  error: {
    en: 'Sorry, your message was not sent. Please try again.',
    fr: 'Désolé, votre message n’a pas été envoyé. Veuillez réessayer.',
  },
}

function ContactForm() {
  const [status, setStatus] = useState<keyof typeof messages | ''>('')
  const { t } = useLanguage()
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!contact.formEndpoint) {
      setStatus('off')
      return
    }

    setSending(true)
    setStatus('')
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
    setSending(false)
  }

  return (
    <form className="card contact-form" onSubmit={handleSubmit}>
      <label>
        {t({ en: "Your Name", fr: "Votre nom" })}
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        {t({ en: "Your Email", fr: "Votre e-mail" })}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {t({ en: "Your Message", fr: "Votre message" })}
        <textarea name="message" rows={5} required minLength={10} />
      </label>

      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending
          ? t({ en: 'Sending...', fr: 'Envoi...' })
          : t({ en: 'Send Message', fr: 'Envoyer' })}{' '}
        <Send size={16} />
      </button>

      <p role="status">{status && t(messages[status])}</p>
    </form>
  )
}

export default ContactForm
