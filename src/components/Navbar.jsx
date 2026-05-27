import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'

function Navbar() {
  const { t, lang, toggle } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollTo(id) {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    { label: t.nav.about,    id: 'about' },
    { label: t.nav.program,  id: 'program' },
    { label: t.nav.speakers, id: 'speakers' },
    { label: t.nav.gallery,  id: 'gallery' },
    { label: t.nav.faq,      id: 'faq' },
  ]

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <span className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          AI Summit
        </span>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label="Site navigation">
          {links.map((link) => (
            <button key={link.id} className="navbar__link" onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar__actions">
          {/* Language toggle */}
          <button
            className="lang-toggle"
            onClick={toggle}
            aria-label="Switch language"
          >
            <span className={lang === 'en' ? 'lang-toggle__option lang-toggle__option--active' : 'lang-toggle__option'}>
              EN
            </span>
            <span className="lang-toggle__divider">|</span>
            <span className={lang === 'ua' ? 'lang-toggle__option lang-toggle__option--active' : 'lang-toggle__option'}>
              UA
            </span>
          </button>

          {/* Register CTA */}
          <button className="btn-primary navbar__cta" onClick={() => scrollTo('registration')}>
            {t.nav.register}
          </button>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {links.map((link) => (
            <button key={link.id} className="navbar__mobile-link" onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
          <button className="btn-primary navbar__mobile-cta" onClick={() => scrollTo('registration')}>
            {t.nav.register}
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
