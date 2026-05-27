function Hero() {
  function scrollToRegistration() {
    const section = document.getElementById('registration')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="container hero__inner">
        <p className="hero__label">June 20, 2026 · Kyiv, Ukraine</p>
        <h1 className="hero__title">EPAM TechSummit 2026</h1>
        <p className="hero__subtitle">
          A one-day corporate conference bringing together engineers, architects, and leaders
          to share knowledge, trends, and real-world experience.
        </p>
        <button className="btn-primary" onClick={scrollToRegistration}>
          Register Now
        </button>
      </div>
    </section>
  )
}

export default Hero
