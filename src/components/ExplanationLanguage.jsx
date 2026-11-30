import { useEffect, useState } from 'react'

const KEY = 'duoswift-ielts-explanation-language'
const EVENT = 'duoswift-ielts-explanation-language'
let current = 'es'

function readLanguage() {
  try {
    const saved = localStorage.getItem(KEY)
    return saved === 'en' || saved === 'es' ? saved : current
  } catch {
    return current
  }
}

export function useExplanationLanguage() {
  const [language, setLanguage] = useState(readLanguage)
  useEffect(() => {
    const sync = () => setLanguage(readLanguage())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  const changeLanguage = (value) => {
    current = value
    try {
      localStorage.setItem(KEY, value)
    } catch {
      // La preferencia sigue disponible durante la sesión.
    }
    setLanguage(value)
    window.dispatchEvent(new Event(EVENT))
  }
  return [language, changeLanguage]
}

export default function ExplanationLanguage({ language, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Idioma de las explicaciones">
      <span>Explicaciones / Explanations:</span>
      <div className="seg">
        <button type="button" className={language === 'es' ? 'active' : ''} aria-pressed={language === 'es'} onClick={() => onChange('es')}>Español</button>
        <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => onChange('en')}>English</button>
      </div>
    </div>
  )
}
