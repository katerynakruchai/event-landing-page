import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Registration() {
  const { t } = useLanguage()
  const r = t.registration
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const ref = useScrollAnimation()

  function validate() {
    const e = r.errors
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = e.nameRequired
    if (!form.email.trim()) {
      newErrors.email = e.emailRequired
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = e.emailInvalid
    }
    if (!form.company.trim()) newErrors.company = e.companyRequired
    return newErrors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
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
      <section className="registration section--blue scroll-reveal" id="registration" ref={ref}>
        <div className="container">
          <div className="registration__success">
            <div className="registration__success-icon">✓</div>
            <h2>{r.successTitle}</h2>
            <p>{r.successMessage(form.name, form.email)}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="registration section--blue scroll-reveal" id="registration" ref={ref}>
      <div className="container">
        <h2 className="section__title section__title--light">{r.title}</h2>
        <p className="registration__subtitle">{r.subtitle}</p>
        <form className="registration__form" onSubmit={handleSubmit} noValidate>
          <div className="form__group">
            <label className="form__label" htmlFor="name">{r.nameLabel}</label>
            <input
              className={`form__input${errors.name ? ' form__input--error' : ''}`}
              id="name" name="name" type="text"
              placeholder={r.namePlaceholder}
              value={form.name} onChange={handleChange}
            />
            {errors.name && <span className="form__error">{errors.name}</span>}
          </div>
          <div className="form__group">
            <label className="form__label" htmlFor="email">{r.emailLabel}</label>
            <input
              className={`form__input${errors.email ? ' form__input--error' : ''}`}
              id="email" name="email" type="email"
              placeholder={r.emailPlaceholder}
              value={form.email} onChange={handleChange}
            />
            {errors.email && <span className="form__error">{errors.email}</span>}
          </div>
          <div className="form__group">
            <label className="form__label" htmlFor="company">{r.companyLabel}</label>
            <input
              className={`form__input${errors.company ? ' form__input--error' : ''}`}
              id="company" name="company" type="text"
              placeholder={r.companyPlaceholder}
              value={form.company} onChange={handleChange}
            />
            {errors.company && <span className="form__error">{errors.company}</span>}
          </div>
          <button className="btn-primary btn-primary--large" type="submit">
            {r.cta}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Registration
