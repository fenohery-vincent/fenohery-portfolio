import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { useLanguage } from '../hooks/language'
import { useTheme } from '../hooks/useTheme'
import Picture from './Picture'
import './Navbar.css'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  // Highlight the section you are looking at
  useEffect(() => {
    function updateActive() {
      let current = 'home'
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (section && section.getBoundingClientRect().top <= 150) {
          current = link.id
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) current = 'contact'
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <motion.header
      className="navbar container"
      layoutRoot
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <a href="#home" className="brand">
        <span className="brand-logo">
          <Picture file={profile.logo} alt="" fallback={profile.initials} />
        </span>
        <span>
          <strong className="brand-name">{profile.name}</strong>
          <small className="brand-subtitle">{t(profile.subtitle)}</small>
        </span>
      </a>

      <nav aria-label="Main">
        <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? 'nav-link active' : 'nav-link'}
                aria-current={active === link.id ? 'true' : undefined}
                onClick={() => {
                  setActive(link.id)
                  setMenuOpen(false)
                }}
              >
                {active === link.id && (
                  <motion.span layoutId="nav-pill" className="nav-pill" />
                )}
                <span className="nav-text">{t(link.label)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-actions">
        <div className="lang-switch" role="group" aria-label="Language">
          {(['en', 'fr'] as const).map((code) => (
            <button
              key={code}
              type="button"
              className={lang === code ? 'active' : ''}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Use dark mode' : 'Use light mode'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              className="icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </motion.span>
          </AnimatePresence>
        </button>

        <a href="#contact" className="btn btn-primary nav-cta">
          {t({ en: "Let's Connect", fr: 'Me contacter' })}{' '}
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="icon-button menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </motion.header>
  )
}

export default Navbar
