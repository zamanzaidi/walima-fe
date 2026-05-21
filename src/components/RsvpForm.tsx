import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { formatNumber } from '../utils/numerals'
import { ScrollReveal } from './ScrollReveal'

export function RsvpForm() {
  const { t, lang } = useLanguage()
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const params = new URLSearchParams()
    data.forEach((value, key) => params.append(key, value.toString()))
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      })
    } catch {
      /* offline / local preview */
    }
    setSubmitted(true)
  }

  return (
    <section className="section rsvp" id="rsvp">
      <ScrollReveal>
        <h2 className="section__title script">{t.rsvp.title}</h2>
        <p className="rsvp__intro">{t.rsvp.intro}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.15}>
        {submitted ? (
          <motion.div
            className="rsvp__success card card--framed"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <p className="script">{t.rsvp.successTitle}</p>
            <p>{t.rsvp.successBody}</p>
          </motion.div>
        ) : (
          <form
            className="rsvp__form card card--framed"
            name="rsvp"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="rsvp" />
            <p className="rsvp__hidden">
              <label>
                {t.rsvp.honeypot} <input name="bot-field" />
              </label>
            </p>
            <label className="rsvp__field">
              <span>{t.rsvp.name}</span>
              <input
                type="text"
                name="name"
                required
                placeholder={t.rsvp.namePlaceholder}
              />
            </label>
            <label className="rsvp__field">
              <span>{t.rsvp.contact}</span>
              <input
                type="text"
                name="contact"
                placeholder={t.rsvp.contactPlaceholder}
              />
            </label>
            <label className="rsvp__field">
              <span>{t.rsvp.guests}</span>
              <select name="guests" defaultValue="1">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {formatNumber(n, lang)}
                  </option>
                ))}
              </select>
            </label>
            <label className="rsvp__field">
              <span>{t.rsvp.attending}</span>
              <select name="attending" defaultValue="yes">
                <option value="yes">{t.rsvp.attendingYes}</option>
                <option value="maybe">{t.rsvp.attendingNo}</option>
              </select>
            </label>
            <label className="rsvp__field">
              <span>{t.rsvp.message}</span>
              <textarea
                name="message"
                rows={3}
                placeholder={t.rsvp.messagePlaceholder}
              />
            </label>
            <motion.button
              type="submit"
              className="btn btn--gold btn--full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.rsvp.submit}
            </motion.button>
            <p className="rsvp__note">{t.rsvp.note}</p>
          </form>
        )}
      </ScrollReveal>
    </section>
  )
}
