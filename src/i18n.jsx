import { createContext, useContext, useEffect, useState } from 'react'
import { ui } from './data.js'

const LangContext = createContext(null)

function initialLang() {
  // A link like ?lang=pt opens the site in Portuguese.
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'pt') return fromUrl
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'pt') return saved
  } catch {}
  return 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang])

  // tr() picks the right language from { en, pt } objects and passes anything else through.
  const tr = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v ? v[lang] : v)
  const toggle = () => setLang((l) => (l === 'en' ? 'pt' : 'en'))

  return <LangContext.Provider value={{ lang, setLang, toggle, t: ui[lang], tr }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
