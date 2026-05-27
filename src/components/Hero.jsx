import Countdown from './Countdown'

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
        <p className="hero__label">October 15, 2026 · EPAM Kyiv Office &amp; Online</p>
        <h1 className="hero__title">AI Adoption &amp; Innovation Summit 2026</h1>
        <p className="hero__subtitle">
          Where enterprise leaders, engineers, and AI practitioners come together to
          accelerate responsible AI adoption — from strategy to production.
        </p>
        <Countdown />
        <button className="btn-primary" onClick={scrollToRegistration}>
          Register Now
        </button>
      </div>
    </section>
  )
}

export default Hero
