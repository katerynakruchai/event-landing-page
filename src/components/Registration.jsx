import { useState } from 'react'

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required.'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!form.company.trim()) newErrors.company = 'Company is required.'
    return newErrors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="registration section--blue" id="registration">
        <div className="container">
          <div className="registration__success">
            <div className="registration__success-icon">✓</div>
            <h2>You're registered!</h2>
            <p>
              Thank you, <strong>{form.name}</strong>! We've received your registration for
              EPAM TechSummit 2026. Check your inbox at <strong>{form.email}</strong> for
              a confirmation email.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="registration section--blue" id="registration">
      <div className="container">
        <h2 className="section__title section__title--light">Register for Free</h2>
        <p className="registration__subtitle">
          Secure your spot at EPAM TechSummit 2026. It only takes a minute.
        </p>
        <form className="registration__form" onSubmit={handleSubmit} noValidate>
          <div className="form__group">
            <label className="form__label" htmlFor="name">Full Name *</label>
            <input
              className={`form__input${errors.name ? ' form__input--error' : ''}`}
              id="name"
              name="name"
              type="text"
              placeholder="Jane Smith"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="form__error">{errors.name}</span>}
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="email">Email Address *</label>
            <input
              className={`form__input${errors.email ? ' form__input--error' : ''}`}
              id="email"
              name="email"
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="form__error">{errors.email}</span>}
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="company">Company *</label>
            <input
              className={`form__input${errors.company ? ' form__input--error' : ''}`}
              id="company"
              name="company"
              type="text"
              placeholder="EPAM Systems"
              value={form.company}
              onChange={handleChange}
            />
            {errors.company && <span className="form__error">{errors.company}</span>}
          </div>

          <button className="btn-primary btn-primary--large" type="submit">
            Register Now
          </button>
        </form>
      </div>
    </section>
  )
}

export default Registration
