import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Lang } from '../hooks/language'

function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() =>
    localStorage.getItem('lang') === 'fr' ? 'fr' : 'en',
  )

  // Remember the choice
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
