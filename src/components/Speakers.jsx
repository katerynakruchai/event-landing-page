import { useState } from 'react'
import SpeakerModal from './SpeakerModal'
import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

function Speakers() {
  const { t } = useLanguage()
  const s = t.speakers
  const [selected, setSelected] = useState(null)
  const ref = useScrollAnimation()

  return (
    <section className="speakers section--gray scroll-reveal" id="speakers" ref={ref}>
      <div className="container">
        <h2 className="section__title">{s.title}</h2>
        <p className="speakers__hint">{s.hint}</p>
        <div className="speakers__grid">
          {s.list.map((speaker, index) => (
            <div
              key={index}
              className="speaker-card"
              onClick={() => setSelected(speaker)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(speaker)}
              aria-label={`View ${speaker.name}'s profile`}
            >
              <div className="speaker-card__avatar">{speaker.initials}</div>
              <h3 className="speaker-card__name">{speaker.name}</h3>
              <p className="speaker-card__title">{speaker.title}</p>
              <p className="speaker-card__company">{speaker.company}</p>
              <div className="speaker-card__social">
                <span className="speaker-card__social-icon" aria-label="LinkedIn">
                  <LinkedInIcon />
                </span>
                <span className="speaker-card__social-icon" aria-label="Twitter/X">
                  <XIcon />
                </span>
              </div>
              <p className="speaker-card__bio">{speaker.bio}</p>
              <span className="speaker-card__cta">View profile →</span>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <SpeakerModal
          speaker={selected}
          labels={{ about: s.about, sessions: s.sessions }}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}

export default Speakers
