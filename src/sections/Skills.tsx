import Reveal from '../components/Reveal'
import { skills } from '../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="container section">
      <Reveal>
        <p className="section-label">Skills</p>
        <h2 className="section-title">What I Use and Am Learning</h2>
      </Reveal>

      <ul className="skills-grid">
        {skills.map(({ name, icon: Icon, color }, index) => (
          <li key={name}>
            <Reveal delay={index * 0.05}>
              <div className="card skill-card">
                <span
                  className="skill-float"
                  style={{ animationDelay: `${index * -0.4}s` }}
                >
                  <Icon size={36} color={color} aria-hidden="true" />
                </span>
                <span className="skill-name">{name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
