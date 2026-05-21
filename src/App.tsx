import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { FloralFrame } from './components/FloralFrame'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Invitation } from './components/Invitation'
import { Couples } from './components/Couples'
import { Countdown } from './components/Countdown'
import { Programme } from './components/Programme'
import { Venue } from './components/Venue'
import { RsvpForm } from './components/RsvpForm'
import { Footer } from './components/Footer'
import { ThemePicker } from './components/ThemePicker'
import './index.css'

function AppContent() {
  const { dir, lang } = useLanguage()

  return (
    <div className={`app app--${lang}`} dir={dir}>
      <FloralFrame />
      <Navigation />
      <main>
        <Hero />
        <Invitation />
        <Couples />
        <Countdown />
        <Programme />
        <Venue />
        <RsvpForm />
      </main>
      <Footer />
      <ThemePicker />
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
