import { useEffect, useRef } from 'react'

// A soft light that follows the mouse when it is over text
function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function move(event: PointerEvent) {
      const element = glow.current
      if (!element || event.pointerType !== 'mouse') return

      const target = event.target as Element
      const overText = target.closest(
        'h1, h2, h3, p, li, a, button, label, strong, small, span',
      )

      element.style.translate = `${event.clientX}px ${event.clientY}px`
      element.style.opacity = overText ? '1' : '0'
    }

    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <div ref={glow} className="cursor-glow" aria-hidden="true" />
}

export default CursorGlow
