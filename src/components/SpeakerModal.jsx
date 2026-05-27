import { useEffect } from 'react'

function SpeakerModal({ speaker, onClose }) {
  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal__header">
          <div className="modal__avatar">{speaker.initials}</div>
          <div className="modal__meta">
            <h2 className="modal__name">{speaker.name}</h2>
            <p className="modal__title">{speaker.title}</p>
            <p className="modal__company">{speaker.company}</p>
            <div className="modal__social">
              <a href={speaker.linkedin} target="_blank" rel="noopener noreferrer" className="social-link social-link--linkedin" aria-label="LinkedIn">
                <LinkedInIcon />
                LinkedIn
              </a>
              <a href={speaker.twitter} target="_blank" rel="noopener noreferrer" className="social-link social-link--twitter" aria-label="Twitter/X">
                <XIcon />
                Twitter / X
              </a>
            </div>
          </div>
        </div>

        <div className="modal__body">
          <h3 className="modal__section-heading">About</h3>
          <p className="modal__bio">{speaker.fullBio}</p>

          <h3 className="modal__section-heading">Sessions at the Summit</h3>
          <ul className="modal__talks">
            {speaker.talks.map((talk, i) => (
              <li key={i} className="modal__talk-item">
                <span className="modal__talk-time">{talk.time}</span>
                <span className="modal__talk-title">{talk.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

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

export default SpeakerModal
