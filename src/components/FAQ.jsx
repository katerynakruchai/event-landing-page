import { useState } from 'react'

const faqs = [
  {
    question: 'Is attendance free?',
    answer:
      'Yes! EPAM TechSummit 2026 is completely free for all registered attendees. Just fill in the registration form and you\'re all set.',
  },
  {
    question: 'Will the sessions be recorded?',
    answer:
      'All keynotes and talks will be recorded and made available to registered attendees within 2 weeks after the event. Workshop recordings may be limited due to their interactive nature.',
  },
  {
    question: 'Is this event only for EPAM employees?',
    answer:
      'No — the event is open to the wider tech community. Engineers, architects, and tech leads from any company are welcome to attend.',
  },
  {
    question: 'What should I bring on the day?',
    answer:
      'Bring a laptop if you\'d like to participate in the hands-on workshop. For talks and panels, just bring yourself and your curiosity. A photo ID may be required at the entrance.',
  },
  {
    question: 'Can I cancel my registration?',
    answer:
      'Yes, you can cancel any time by emailing techsummit@epam.com. Since the event is free, there are no penalties — but we appreciate a heads-up so we can offer your spot to someone on the waitlist.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq section--white" id="faq">
      <div className="container">
        <h2 className="section__title">Frequently Asked Questions</h2>
        <div className="faq__list">
          {faqs.map((item, index) => (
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
