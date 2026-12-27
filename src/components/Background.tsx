import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import './Background.css'

// Soft shapes that move gently as you scroll (parallax)
function Background() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const moveUp = useTransform(scrollYProgress, [0, 1], [0, -200])
  const moveDown = useTransform(scrollYProgress, [0, 1], [0, 200])

  return (
    <div className="background" aria-hidden="true">
      <motion.span
        className="shape shape-one"
        style={{ y: reduceMotion ? 0 : moveDown }}
      />
      <motion.span
        className="shape shape-two"
        style={{ y: reduceMotion ? 0 : moveUp }}
      />
    </div>
  )
}

export default Background
