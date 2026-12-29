import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const reduceMotion = useReducedMotion()
  const word = words[index]

  useEffect(() => {
    let delay = deleting ? 45 : 90 // speed per letter
    if (!deleting && length === word.length) delay = 5000 // stay 5 seconds
    if (reduceMotion) delay = 5000

    const timer = setTimeout(() => {
      if (reduceMotion) {
        setIndex((index + 1) % words.length)
      } else if (!deleting && length === word.length) {
        setDeleting(true)
      } else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((index + 1) % words.length)
      } else {
        setLength(length + (deleting ? -1 : 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [index, length, deleting, reduceMotion, word, words])

  return (
    <span className="typewriter">
      {/* Screen readers get the full titles */}
      <span className="sr-only">{words.join(', ')}</span>

      {/* Hidden copies reserve space so the page does not jump */}
      {words.map((item) => (
        <span key={item} className="typewriter-space" aria-hidden="true">
          {item}
        </span>
      ))}

      <span aria-hidden="true">
        <span style={{ color: 'var(--violet)' }}>
          {reduceMotion ? word : word.slice(0, length)}
        </span>
        <span className="cursor" />
      </span>
    </span>
  )
}

export default Typewriter
