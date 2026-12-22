import { useState, useEffect } from 'react'

// Devuelve el href ("#id") de la sección que cruza el centro de la pantalla.
// `hrefs` tiene que ser una referencia estable (definida fuera del componente).
export default function useActiveSection(hrefs) {
  const [active, setActive] = useState(hrefs[0] ?? null)

  useEffect(() => {
    const sections = hrefs.map((href) => document.querySelector(href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -54% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [hrefs])

  return active
}
