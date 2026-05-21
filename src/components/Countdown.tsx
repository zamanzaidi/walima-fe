import { motion } from 'framer-motion'
import { EVENTS } from '../data/invitation'
import { useLanguage } from '../context/LanguageContext'
import { getEventDisplay } from '../i18n/content'
import { formatNumber } from '../utils/numerals'
import { useCountdown } from '../hooks/useCountdown'
import { ScrollReveal } from './ScrollReveal'

const UNITS = ['days', 'hours', 'minutes', 'seconds'] as const

export function Countdown() {
  const { t, lang } = useLanguage()
  const walima = EVENTS[1]
  const remaining = useCountdown(walima.date)
  const { date } = getEventDisplay(walima, lang)

  return (
    <section className="section countdown" id="countdown">
      <ScrollReveal>
        <p className="section__eyebrow">{t.countdown.eyebrow}</p>
        <h2 className="section__title script">{t.countdown.title}</h2>
        <p className="countdown__date">{date}</p>
      </ScrollReveal>
      <div className="countdown__grid">
        {UNITS.map((unit, i) => (
          <ScrollReveal key={unit} delay={0.1 * i}>
            <motion.div
              className="countdown__unit"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.span
                key={remaining[unit]}
                className="countdown__value"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {formatNumber(remaining[unit], lang, { minDigits: 2 })}
              </motion.span>
              <span className="countdown__label">{t.countdown.units[unit]}</span>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
      {remaining.done && (
        <p className="countdown__celebrate">{t.countdown.celebrate}</p>
      )}
    </section>
  )
}
