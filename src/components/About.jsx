import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function About() {
  const { t } = useLanguage()
  const a = t.about
  const ref = useScrollAnimation()

  return (
    <section className="about section--gray scroll-reveal" id="about" ref={ref}>
      <div className="container">
        <h2 className="section__title">{a.title}</h2>
        <div className="about__content">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
          <p>{a.p3}</p>
        </div>
      </div>
    </section>
  )
}

export default About
