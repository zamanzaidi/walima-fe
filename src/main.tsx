import { StrictMode, useEffect, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import App from './App.tsx'
import { isThemeId, THEME_STORAGE_KEY } from './themes'

try {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  if (storedTheme && isThemeId(storedTheme)) {
    document.documentElement.setAttribute('data-theme', storedTheme)
  }
  document.documentElement.removeAttribute('data-layout')
  localStorage.removeItem('walima-layout')
} catch {
  /* ignore */
}

function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const id = requestAnimationFrame(raf)

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href')
        if (!href || href === '#') return
        const target = document.querySelector(href)
        if (target) {
          e.preventDefault()
          lenis.scrollTo(target as HTMLElement, { offset: -72 })
        }
      })
    })

    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  return children
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmoothScrollProvider>
      <App />
    </SmoothScrollProvider>
  </StrictMode>,
)
