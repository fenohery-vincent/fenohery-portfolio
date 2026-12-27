import { GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal'
import { education } from '../data/education'
import './Education.css'

function Education() {
  return (
    <section id="education" className="container section">
      <Reveal>
        <p className="section-label">Education</p>
        <h2 className="section-title">Where I Studied</h2>
      </Reveal>

      <div className="education-grid">
        {education.map((item, index) => (
          <Reveal key={item.school} delay={index * 0.15}>
            <article className="card education-card">
              <div className="school-logo">
                {item.logo ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${item.logo}`}
                    alt={`${item.school} logo`}
                  />
                ) : (
                  <GraduationCap size={28} aria-hidden="true" />
                )}
              </div>
              <h3>{item.school}</h3>
              <p className="school-period">{item.period}</p>
              <p className="text-muted">{item.major}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Education
