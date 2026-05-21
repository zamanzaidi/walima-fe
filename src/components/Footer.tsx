import { useLanguage } from '../context/LanguageContext'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <p className="footer__text script">{t.footer.text}</p>
      <p className="footer__family">{t.footer.family}</p>
      <a href="#top" className="footer__top">
        {t.footer.top}
      </a>
    </footer>
  )
}
