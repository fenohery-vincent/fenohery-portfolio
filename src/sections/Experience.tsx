import { HandHeart } from 'lucide-react'
import { useLanguage } from '../hooks/language'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'
import { experience } from '../data/experience'
import './Experience.css'

function Experience() {
  const { t } = useLanguage()
  return (
    <section id="experience" className="container section">
      <Reveal>
        <p className="section-label">{t({ en: "Experience", fr: "Expérience" })}</p>
        <h2 className="section-title">{t({ en: "Experience & Volunteering", fr: "Expérience et bénévolat" })}</h2>
      </Reveal>

      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal key={item.organization} delay={index * 0.15}>
            <article className="card experience-card">
              <div className="org-logo">
                <Picture
                  file={item.logo}
                  alt={`${item.organization} logo`}
                  fallback={<HandHeart size={28} aria-hidden="true" />}
                />
              </div>

              <div>
                <h3>{item.organization}</h3>
                <p className="experience-role">{t(item.role)}</p>
                <p className="experience-period text-muted">{t(item.period)}</p>
                <ul className="experience-tasks text-muted">
                  {item.tasks.map((task) => (
                    <li key={task.en}>{t(task)}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Experience
