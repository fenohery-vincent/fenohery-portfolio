import { GraduationCap } from 'lucide-react'
import { useLanguage } from '../hooks/language'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'
import { education } from '../data/education'
import './Education.css'

function Education() {
  const { t } = useLanguage()
  return (
    <section id="education" className="container section">
      <Reveal>
        <p className="section-label">{t({ en: "Education", fr: "Formation" })}</p>
        <h2 className="section-title">{t({ en: "Where I Studied", fr: "Mes études" })}</h2>
      </Reveal>

      <div className="education-grid">
        {education.map((item, index) => (
          <Reveal key={item.school} delay={index * 0.15}>
            <article className="card education-card">
              <div className="school-logo">
                <Picture
                  file={item.logo}
                  alt={`${item.school} logo`}
                  fallback={<GraduationCap size={28} aria-hidden="true" />}
                />
              </div>
              <h3>{item.school}</h3>
              <p className="school-period">{t(item.period)}</p>
              <p className="text-muted">{t(item.major)}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Education
