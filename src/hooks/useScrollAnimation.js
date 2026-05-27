import { useEffect, useRef } from 'react'

/**
 * Returns a ref to attach to any element.
 * When that element enters the viewport, the class
 * "animate-in" is added, triggering the CSS animation.
 */
export function useScrollAnimation() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('animate-in')
          observer.unobserve(el) // fire once
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
