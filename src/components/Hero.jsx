import Countdown from './Countdown'
import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Hero() {
  const { t } = useLanguage()
  const h = t.hero
  const ref = useScrollAnimation()

  function scrollToRegistration() {
    const section = document.getElementById('registration')
    if (section) section.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero scroll-reveal" ref={ref}>
      <div className="container hero__inner">
        <p className="hero__label">{h.label}</p>
        <h1 className="hero__title">{h.title}</h1>
        <p className="hero__subtitle">{h.subtitle}</p>
        <Countdown t={h} />
        <button className="btn-primary" onClick={scrollToRegistration}>
          {h.cta}
        </button>
      </div>
    </section>
  )
}

export default Hero
