import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { getCoupleDisplay } from '../i18n/content'
import { COUPLES } from '../data/invitation'
import { GoldRibbon } from './GoldRibbon'

export function Hero() {
  const { t, lang } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3])
  const [first, second] = COUPLES

  return (
    <header className="hero" ref={ref} id="top">
      <motion.div className="hero__parallax" style={{ y, opacity }}>
        <GoldRibbon />
        <motion.p
          className="hero__invocation"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          {t.hero.invocation1}{' '}
          <em>{t.hero.invocation1Em}</em> {t.hero.invocation1Rest}
        </motion.p>
        <motion.p
          className="hero__invocation"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {t.hero.invocation2}
        </motion.p>
        <motion.h1
          className="hero__title script"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {t.hero.title}
        </motion.h1>
        <motion.p
          className="hero__date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          {lang === 'ur' ? (
            <>
              <span>{t.hero.dateMain}</span>
              <span className="hero__date-sep" aria-hidden="true">
                /
              </span>
              <span>{t.hero.dateDay}</span>
            </>
          ) : (
            t.hero.date
          )}
        </motion.p>
        <motion.div
          className="hero__divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        />
        <motion.div
          className="hero__couples-preview"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <span className="script">{getCoupleDisplay(first, lang).short}</span>
          <span className="hero__rose" aria-hidden="true">
            ✿
          </span>
          <span className="script">{getCoupleDisplay(second, lang).short}</span>
        </motion.div>
      </motion.div>
      <motion.a
        href="#invitation"
        className="hero__scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label={t.hero.scrollAria}
      >
        <span>{t.hero.scroll}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 14 L4 8 L5.4 6.6 L10 11.2 L14.6 6.6 L16 8 Z" />
        </svg>
      </motion.a>
    </header>
  )
}
