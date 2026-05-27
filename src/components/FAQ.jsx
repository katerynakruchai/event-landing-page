import { useState } from 'react'

const faqs = [
  {
    question: 'Will sessions be recorded and shared after the event?',
    answer:
      'Yes — all keynotes, talks, and the panel discussion will be recorded and made available to every registered attendee within 10 business days after the event. Workshop recordings are also shared, though some hands-on sections may be edited for clarity.',
  },
  {
    question: 'Can I attend remotely if I cannot make it to Kyiv in person?',
    answer:
      'Absolutely. The summit runs in hybrid mode. Remote attendees receive a live-stream link and a dedicated Slack channel for Q&A. All sessions are streamed in real time with a 5-minute delay, and the recording is identical to the on-site cut.',
  },
  {
    question: 'Are there any technical prerequisites for the workshop?',
    answer:
      'For the RAG Pipeline workshop you will need a laptop with a modern browser and an active Azure account (free tier is sufficient). Step-by-step setup instructions will be emailed to registered attendees one week before the event. No prior Azure OpenAI experience is required.',
  },
  {
    question: 'Who should attend this summit?',
    answer:
      'The summit is aimed at software engineers, architects, AI/ML practitioners, product managers, and business leaders who are involved in planning or delivering AI initiatives inside their organizations. Sessions span both technical depth and strategic perspective, so there is value for attendees at all levels.',
  },
  {
    question: 'Is there a cost to attend, and how do I get a refund if I cannot make it?',
    answer:
      'Attendance is completely free for all registered participants. If your plans change, simply email summit@epam.com to cancel your spot so we can offer it to someone on the waitlist — no penalties or refund process needed.',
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
