import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { LanguageWelcomeModal } from '../components/LanguageWelcomeModal'
import { translations, type Lang } from '../i18n/translations'
import { formatNumerals, localizeDeep } from '../utils/numerals'

const STORAGE_KEY = 'walima-lang'

type Messages = (typeof translations)[Lang]

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: Messages
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'ur') return stored
  } catch {
    /* private browsing */
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [showWelcome, setShowWelcome] = useState(true)
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const confirmLanguage = useCallback(
    (next: Lang) => {
      setLang(next)
      setShowWelcome(false)
    },
    [setLang],
  )

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ur' : 'en')
  }, [lang, setLang])

  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en'
    document.documentElement.dir = dir
    document.title = formatNumerals(
      lang === 'ur' ? 'دعوتِ وليمہ | جون 2026' : 'Dawat-E-Walima | June 2026',
      lang,
    )
  }, [lang, dir])

  useEffect(() => {
    document.body.classList.toggle('lang-welcome-open', showWelcome)
    return () => {
      document.body.classList.remove('lang-welcome-open')
    }
  }, [showWelcome])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: localizeDeep(translations[lang], lang),
      dir,
    }),
    [lang, setLang, toggleLang, dir],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <LanguageWelcomeModal
        open={showWelcome}
        suggestedLang={lang}
        onSelect={confirmLanguage}
      />
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
