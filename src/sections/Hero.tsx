import type { PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import Typewriter from '../components/Typewriter'
import { profile } from '../data/portfolio'
import portrait from '../assets/portrait.svg'
import './Hero.css'

// Items appear one after another
const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function Hero() {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0))
  const rotateY = useSpring(useMotionValue(0))

  // Tilt the photo toward the mouse
  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 10)
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -10)
  }

  function resetTilt() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <section id="home" className="container section hero">
      <motion.div variants={group} initial="hidden" animate="show">
        <motion.p variants={item} className="section-label">
          Hello, I'm
        </motion.p>
        <motion.h1 variants={item}>{profile.name}</motion.h1>
        <motion.p variants={item} className="hero-title">
          <Typewriter words={profile.professions} />
        </motion.p>
        <motion.p variants={item} className="hero-intro text-muted">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="hero-buttons">
          <a
  href="#projects"
  className="btn btn-primary"
  onClick={() => document.getElementById('projects')?.scrollIntoView()}
>
            View My Projects <ArrowUpRight size={18} className="arrow" />
          </a>

          {profile.resumeFile ? (
            <a
              href={`${import.meta.env.BASE_URL}${profile.resumeFile}`}
              download
              className="btn btn-secondary"
            >
              Download My Resume <Download size={18} />
            </a>
          ) : (
            <button type="button" className="btn btn-secondary" disabled>
              Resume coming soon <Download size={18} />
            </button>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="portrait-wrap"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="portrait"
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            onPointerMove={handleMove}
            onPointerLeave={resetTilt}
          >
            <img src={portrait} alt="Portrait of Fenohery (placeholder)" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
