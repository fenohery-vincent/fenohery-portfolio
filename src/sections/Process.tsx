import { useLanguage } from '../hooks/language'
import Reveal from '../components/Reveal'
import { process } from '../data/process'
import './Process.css'

function Process() {
  const { t } = useLanguage()

  return (
    <section id="process" className="container section">
      <Reveal>
        <p className="section-label">
          {t({ en: 'My Process', fr: 'Ma méthode' })}
        </p>
        <h2 className="section-title">
          {t({ en: 'How I Work', fr: 'Comment je travaille' })}
        </h2>
      </Reveal>

      <ol className="process-list">
        {process.map(({ title, description, icon: Icon }, index) => (
          <li key={title.en}>
            <Reveal delay={index * 0.12}>
              <div className="card process-card">
                <div className="process-top">
                  <span className="process-icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="process-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{t(title)}</h3>
                <p className="text-muted">{t(description)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Process
