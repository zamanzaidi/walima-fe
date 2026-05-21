import { motion } from 'framer-motion'
import { EVENTS } from '../data/invitation'
import { useLanguage } from '../context/LanguageContext'
import { getEventDisplay } from '../i18n/content'
import { downloadIcs, googleCalendarUrl } from '../utils/calendar'
import { ScrollReveal } from './ScrollReveal'

export function Programme() {
  const { t, lang } = useLanguage()

  return (
    <section className="section programme" id="programme">
      <ScrollReveal>
        <h2 className="section__title script">{t.programme.title}</h2>
      </ScrollReveal>
      <div className="programme__timeline">
        {EVENTS.map((event, i) => {
          const e = getEventDisplay(event, lang)

          return (
            <ScrollReveal key={event.id} delay={i * 0.2}>
              <motion.article
                className="event-card"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="event-card__marker" aria-hidden="true" />
                <p className="event-card__date">{e.date}</p>
                <h3 className="event-card__label">{e.label}</h3>
                {e.extra && <p className="event-card__extra">{e.extra}</p>}
                <p className="event-card__time">{e.time}</p>
                <p className="event-card__location">
                  <strong>{e.location}</strong>
                  <span> — {e.locationDetail}</span>
                </p>
                <div className="event-card__actions">
                  <a
                    href={googleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    {t.programme.googleCalendar}
                  </a>
                  <button
                    type="button"
                    className="btn btn--gold"
                    onClick={() => downloadIcs(event)}
                  >
                    {t.programme.saveTheDate}
                  </button>
                </div>
              </motion.article>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
