import { useLayoutEffect, useState } from 'react'

type Theme = 'light' | 'dark'

// Read the saved choice. Light is the default.
function getSavedTheme(): Theme {
  return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getSavedTheme)

  // Apply the theme to the page and remember it
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return { theme, toggleTheme }
}
