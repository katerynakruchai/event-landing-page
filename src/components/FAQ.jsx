import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function FAQ() {
  const { t } = useLanguage()
  const f = t.faq
  const [openIndex, setOpenIndex] = useState(null)
  const ref = useScrollAnimation()

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq section--white scroll-reveal" id="faq" ref={ref}>
      <div className="container">
        <h2 className="section__title">{f.title}</h2>
        <div className="faq__list">
          {f.items.map((item, index) => (
            <div
              key={index}
              className={`faq__item${openIndex === index ? ' faq__item--open' : ''}`}
            >
              <button className="faq__question" onClick={() => toggle(index)}>
                <span>{item.question}</span>
                <span className="faq__icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq__answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
