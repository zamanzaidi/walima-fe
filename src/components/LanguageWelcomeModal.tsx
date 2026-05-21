import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import type { Lang } from '../i18n/translations'

type Props = {
  open: boolean
  suggestedLang: Lang
  onSelect: (lang: Lang) => void
}

export function LanguageWelcomeModal({ open, suggestedLang, onSelect }: Props) {
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    return () => {
      if (prev instanceof HTMLElement) prev.focus()
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div
      className="lang-welcome"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-welcome-title"
    >
      <div className="lang-welcome__card card card--framed">
        <p className="lang-welcome__eyebrow">Dawat-E-Walima 2026</p>
        <h2 id="lang-welcome-title" className="lang-welcome__title script">
          Welcome
        </h2>
        <p className="lang-welcome__title-ur" dir="rtl" lang="ur">
          خوش آمدید
        </p>
        <div className="ornament" aria-hidden="true" />
        <p className="lang-welcome__subtitle">
          Please choose your preferred language
        </p>
        <p className="lang-welcome__subtitle-ur" dir="rtl" lang="ur">
          براہِ کرم اپنی زبان منتخب کریں
        </p>
        <div className="lang-welcome__actions">
          <button
            type="button"
            className={`lang-welcome__btn lang-welcome__btn--en${suggestedLang === 'en' ? ' lang-welcome__btn--suggested' : ''}`}
            onClick={() => onSelect('en')}
          >
            <span className="lang-welcome__btn-label">English</span>
            <span className="lang-welcome__btn-hint">Continue in English</span>
          </button>
          <button
            type="button"
            className={`lang-welcome__btn lang-welcome__btn--ur${suggestedLang === 'ur' ? ' lang-welcome__btn--suggested' : ''}`}
            onClick={() => onSelect('ur')}
          >
            <span className="lang-welcome__btn-label" dir="rtl" lang="ur">
              اردو
            </span>
            <span className="lang-welcome__btn-hint" dir="rtl" lang="ur">
              اردو میں جاری رکھیں
            </span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
