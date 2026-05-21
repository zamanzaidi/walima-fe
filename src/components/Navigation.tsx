import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { LanguageToggle } from './LanguageToggle'

const LINKS = [
  { href: '#invitation', key: 'invitation' as const },
  { href: '#couples', key: 'couples' as const },
  { href: '#programme', key: 'programme' as const },
  { href: '#venue', key: 'venue' as const },
  { href: '#rsvp', key: 'rsvp' as const },
]

export function Navigation() {
  const { t } = useLanguage()

  return (
    <motion.nav
      className="nav"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <ul className="nav__list">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="nav__link">
              {t.nav[link.key]}
            </a>
          </li>
        ))}
        <LanguageToggle />
      </ul>
    </motion.nav>
  )
}
