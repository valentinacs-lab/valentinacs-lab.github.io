import { useEffect, useRef, useState } from 'react'

// Observa el elemento y marca `visible` la primera vez que entra en pantalla.
// Si el usuario pidió menos movimiento, aparece de inmediato.
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px', ...options }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return [ref, visible]
}
