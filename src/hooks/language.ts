import { createContext, useContext } from 'react'

export type Lang = 'en' | 'fr'
export type Text = { en: string; fr: string }

export const LanguageContext = createContext<{
  lang: Lang
  setLang: (lang: Lang) => void
}>({ lang: 'en', setLang: () => {} })

export function useLanguage() {
  const { lang, setLang } = useContext(LanguageContext)
  // t picks the English or French version of a text
  const t = (text: Text) => text[lang]
  return { lang, setLang, t }
}
