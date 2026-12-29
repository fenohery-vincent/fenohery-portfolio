import { MotionConfig } from 'motion/react'
import { useLanguage } from './hooks/language'
import Background from './components/Background'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Process from './sections/Process'
import Contact from './sections/Contact'
import './animations.css'
import './responsive.css'
import './custom.css'

function App() {
  const { t } = useLanguage()

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        {t({ en: "Skip to content", fr: "Aller au contenu" })}
      </a>
      <Background />
      <CursorGlow />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Process />

        <Contact />
      </main>
    </MotionConfig>
  )
}

export default App
