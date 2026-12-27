import { HandHeart } from 'lucide-react'
import Reveal from '../components/Reveal'
import { experience } from '../data/experience'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="container section">
      <Reveal>
        <p className="section-label">Experience</p>
        <h2 className="section-title">Experience & Volunteering</h2>
      </Reveal>

      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal key={item.organization} delay={index * 0.15}>
            <article className="card experience-card">
              <div className="org-logo">
                {item.logo ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${item.logo}`}
                    alt={`${item.organization} logo`}
                  />
                ) : (
                  <HandHeart size={28} aria-hidden="true" />
                )}
              </div>

              <div>
                <h3>{item.organization}</h3>
                <p className="experience-role">{item.role}</p>
                <p className="experience-period text-muted">{item.period}</p>
                <ul className="experience-tasks text-muted">
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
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
