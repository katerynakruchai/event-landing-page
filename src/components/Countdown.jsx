import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'

const EVENT_DATE = new Date('2026-10-15T09:00:00')

function getTimeLeft() {
  const diff = EVENT_DATE - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(n) {
  return String(n).padStart(2, '0')
}

// t = hero translation strings passed from Hero
function Countdown({ t }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (!timeLeft) {
    return (
      <div className="countdown">
        <p className="countdown__started">{t.countdownStarted}</p>
      </div>
    )
  }

  const units = [
    { label: t.days,    value: timeLeft.days },
    { label: t.hours,   value: pad(timeLeft.hours) },
    { label: t.minutes, value: pad(timeLeft.minutes) },
    { label: t.seconds, value: pad(timeLeft.seconds) },
  ]

  return (
    <div className="countdown">
      {units.map((unit, i) => (
        <div key={unit.label} className="countdown__unit">
          <span className="countdown__number">{unit.value}</span>
          <span className="countdown__label">{unit.label}</span>
          {i < units.length - 1 && <span className="countdown__sep">:</span>}
        </div>
      ))}
    </div>
  )
}

export default Countdown
