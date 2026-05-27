import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

// Fixed dimensions for stable picsum URLs
const PHOTO_SIZES = [
  { w: 800, h: 530 },
  { w: 800, h: 530 },
  { w: 800, h: 530 },
  { w: 800, h: 530 },
  { w: 800, h: 530 },
  { w: 800, h: 530 },
]

// Deterministic picsum seeds mapped by index
const SEEDS = [10, 20, 30, 40, 50, 60]

function Gallery() {
  const { t } = useLanguage()
  const g = t.gallery
  const [lightbox, setLightbox] = useState(null)
  const ref = useScrollAnimation()

  function openLightbox(photo, idx) {
    setLightbox({ photo, idx })
    document.body.style.overflow = 'hidden'
  }

  function closeLightbox() {
    setLightbox(null)
    document.body.style.overflow = ''
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) closeLightbox()
  }

  return (
    <section className="gallery section--gray scroll-reveal" id="gallery" ref={ref}>
      <div className="container">
        <h2 className="section__title">{g.title}</h2>
        <p className="gallery__subtitle">{g.subtitle}</p>
        <div className="gallery__grid">
          {g.photos.map((photo, idx) => {
            const seed = SEEDS[idx]
            const { w, h } = PHOTO_SIZES[idx]
            const src = `https://picsum.photos/seed/${seed}/${w}/${h}`
            return (
              <div
                key={photo.id}
                className="gallery__item"
                onClick={() => openLightbox({ ...photo, src }, idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openLightbox({ ...photo, src }, idx)}
                aria-label={`View photo: ${photo.caption}`}
              >
                <img
                  src={src}
                  alt={photo.caption}
                  className="gallery__img"
                  loading="lazy"
                />
                <div className="gallery__caption">
                  <span>{photo.caption}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox-overlay" onClick={handleOverlayClick}>
          <div className="lightbox">
            <button className="lightbox__close" onClick={closeLightbox} aria-label="Close">
              ✕
            </button>
            <img
              src={lightbox.photo.src}
              alt={lightbox.photo.caption}
              className="lightbox__img"
            />
            <p className="lightbox__caption">{lightbox.photo.caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
