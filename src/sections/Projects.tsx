import { ArrowUpRight } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { useLanguage } from '../hooks/language'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import './Projects.css'

function Projects() {
  const { t } = useLanguage()
  return (
    <section id="projects" className="container section">
      <Reveal>
        <p className="section-label">{t({ en: "Projects", fr: "Projets" })}</p>
        <h2 className="section-title">{t({ en: "Selected Projects", fr: "Projets sélectionnés" })}</h2>
      </Reveal>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.image} delay={index * 0.15}>
            <article className="card project-card">
              <div className="project-image">
                <Picture
                  file={project.image}
                  alt={t(project.name)}
                  fallback={
                    <div className="picture-missing">{project.image}</div>
                  }
                />
              </div>

              <div className="project-body">
                <p className="project-date">{t(project.date)}</p>
                <h3>{t(project.name)}</h3>
                <p className="text-muted">{t(project.description)}</p>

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
                      {t({ en: "Live Site", fr: "Voir le site" })}{' '}
                      <ArrowUpRight size={16} className="arrow" />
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
