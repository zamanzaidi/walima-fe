import { useEffect, useState } from 'react'
import { THEMES, THEME_STORAGE_KEY, isThemeId, type ThemeId } from '../themes'

function readStoredTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored && isThemeId(stored)) return stored
  } catch {
    /* ignore */
  }
  return 'classic'
}

export function ThemePicker() {
  const [theme, setTheme] = useState<ThemeId>(readStoredTheme)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.removeAttribute('data-layout')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
      localStorage.removeItem('walima-layout')
    } catch {
      /* ignore */
    }
  }, [theme])

  return (
    <div className={`theme-picker${open ? ' theme-picker--open' : ''}`}>
      <button
        type="button"
        className="theme-picker__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="theme-picker-panel"
        title="Try color combinations"
      >
        <span className="theme-picker__toggle-dots" aria-hidden="true">
          {THEMES.find((t) => t.id === theme)?.swatches.map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </span>
        <span className="theme-picker__toggle-label">Colors</span>
      </button>
      {open && (
        <div id="theme-picker-panel" className="theme-picker__panel" role="listbox" aria-label="Color theme">
          <p className="theme-picker__hint">Preview a palette — your choice is saved in this browser.</p>
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="option"
              aria-selected={theme === t.id}
              className={`theme-picker__option${theme === t.id ? ' theme-picker__option--active' : ''}`}
              onClick={() => {
                setTheme(t.id)
                setOpen(false)
              }}
            >
              <span className="theme-picker__swatches" aria-hidden="true">
                {t.swatches.map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </span>
              <span className="theme-picker__name">{t.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
