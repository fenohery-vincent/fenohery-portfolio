import { ArrowUpRight } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="container section">
      <Reveal>
        <p className="section-label">Projects</p>
        <h2 className="section-title">Selected Projects</h2>
      </Reveal>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.15}>
            <article className="card project-card">
              <div className="project-image">
                <img src={project.image} alt={`Preview of ${project.name}`} />
              </div>

              <div className="project-body">
                <p className="project-date">{project.date}</p>
                <h3>{project.name}</h3>
                <p className="text-muted">{project.description}</p>

                <ul className="project-tags">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                    >
                      <SiGithub size={16} aria-hidden="true" /> Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      Live Site <ArrowUpRight size={16} className="arrow" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Projects
