import { motion } from 'framer-motion'
import { COUPLES } from '../data/invitation'
import { useLanguage } from '../context/LanguageContext'
import { getCoupleDisplay } from '../i18n/content'
import { ScrollReveal } from './ScrollReveal'

type Couple = (typeof COUPLES)[number]

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

function CoupleCard({
  couple,
  index,
}: {
  couple: Couple
  index: number
}) {
  const { t, lang } = useLanguage()
  const c = getCoupleDisplay(couple, lang)

  return (
    <motion.article
      className="couple-card"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, boxShadow: '0 24px 48px var(--card-hover-shadow)' }}
    >
      <h3 className="couple-card__short script">{c.short}</h3>
      <div className="couple-card__person">
        <p className="couple-card__role">{t.couples.groom}</p>
        <p className="couple-card__name">{c.groom}</p>
        <p className="couple-card__note">{c.groomNote}</p>
      </div>
      <p className="couple-card__with script">{t.couples.with}</p>
      <div className="couple-card__person">
        <p className="couple-card__role">{t.couples.bride}</p>
        <p className="couple-card__name">{c.bride}</p>
        <p className="couple-card__note">{c.brideNote}</p>
      </div>
    </motion.article>
  )
}

function CouplesRose() {
  return (
    <motion.div
      className="couples__rose"
      aria-hidden="true"
      initial={{ scaleY: 0, opacity: 0 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 40 200" className="couples__rose-svg">
        <path
          d="M20 200 Q18 120 20 80 Q22 40 20 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M20 50 Q5 45 8 60 Q12 70 20 65 Q28 70 32 60 Q35 45 20 50"
          fill="currentColor"
          opacity="0.3"
        />
        <circle cx="20" cy="12" r="8" fill="currentColor" opacity="0.5" />
        <ellipse cx="14" cy="18" rx="5" ry="7" fill="currentColor" opacity="0.25" />
        <ellipse cx="26" cy="18" rx="5" ry="7" fill="currentColor" opacity="0.25" />
      </svg>
    </motion.div>
  )
}

export function Couples() {
  const { t } = useLanguage()
  const [first, second] = COUPLES

  return (
    <section className="section section--wide couples" id="couples">
      <ScrollReveal>
        <h2 className="section__title script">{t.couples.title}</h2>
      </ScrollReveal>
      <div className="couples__layout">
        <CoupleCard couple={first} index={0} />
        <CouplesRose />
        <CoupleCard couple={second} index={1} />
      </div>
    </section>
  )
}
