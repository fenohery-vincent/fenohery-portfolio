import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { contact } from '../data/contact'

function ContactForm() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!contact.formEndpoint) {
      setStatus('The form is not connected yet. Your message was not sent.')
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
      setStatus('Thank you! Your message has been sent.')
    } catch {
      setStatus('Sorry, your message was not sent. Please try again.')
    }
    setSending(false)
  }

  return (
    <form className="card contact-form" onSubmit={handleSubmit}>
      <label>
        Your Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Your Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Your Message
        <textarea name="message" rows={5} required minLength={10} />
      </label>

      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? 'Sending...' : 'Send Message'} <Send size={16} />
      </button>

      <p role="status">{status}</p>
    </form>
  )
}

export default ContactForm
