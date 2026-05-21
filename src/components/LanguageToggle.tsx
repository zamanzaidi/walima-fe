import { useLanguage } from '../context/LanguageContext'
import type { Lang } from '../i18n/translations'

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()

  return (
    <li className="nav__lang">
      <div className="lang-toggle" role="group" aria-label="Language">
        {(['en', 'ur'] as Lang[]).map((code) => (
          <button
            key={code}
            type="button"
            className={`lang-toggle__btn${lang === code ? ' lang-toggle__btn--active' : ''}`}
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            aria-label={code === 'en' ? t.lang.switchToEn : t.lang.switchTo}
          >
            {code === 'en' ? 'EN' : 'اردو'}
          </button>
        ))}
      </div>
    </li>
  )
}
