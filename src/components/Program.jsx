import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Program() {
  const { t } = useLanguage()
  const p = t.program
  const ref = useScrollAnimation()

  return (
    <section className="program section--white scroll-reveal" id="program" ref={ref}>
      <div className="container">
        <h2 className="section__title">{p.title}</h2>
        <div className="timeline">
          {p.items.map((item, index) => (
            <div key={index} className={`timeline__item timeline__item--${item.type}`}>
              <div className="timeline__time">{item.time}</div>
              <div className="timeline__dot" />
              <div className="timeline__body">
                <span className={`timeline__tag timeline__tag--${item.type}`}>
                  {p.tags[item.type]}
                </span>
                <p className="timeline__title">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
