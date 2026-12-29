import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../hooks/language'
import Reveal from '../components/Reveal'
import { about } from '../data/about'
import './About.css'

function About() {
  const { t } = useLanguage()
  return (
    <section id="about" className="container section about">
      <Reveal>
        <p className="section-label">{t({ en: "About Me", fr: "À propos de moi" })}</p>
        <h2 className="section-title">{t(about.heading)}</h2>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="card">
          <p className="text-muted about-text">{t(about.description)}</p>
          <a href="#education" className="btn btn-secondary">
            {t({ en: "More About Me", fr: "En savoir plus" })}{' '}
            <ArrowUpRight size={18} className="arrow" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default About
