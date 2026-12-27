import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { about } from '../data/about'
import './About.css'

function About() {
  return (
    <section id="about" className="container section about">
      <Reveal>
        <p className="section-label">About Me</p>
        <h2 className="section-title">{about.heading}</h2>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="card">
          <p className="text-muted about-text">{about.description}</p>
          <a href="#education" className="btn btn-secondary">
            More About Me <ArrowUpRight size={18} className="arrow" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default About
