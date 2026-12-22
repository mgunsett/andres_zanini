import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Entrada de una sección: los elementos con `data-reveal` suben y aparecen en
// cascada, una sola vez. Con "reducir movimiento" quedan visibles desde el inicio.
export default function useReveal(ref, { start = 'top 78%', stagger = 0.07 } = {}) {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        gsap.utils.toArray('[data-reveal]', ref.current),
        { y: 28, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger, clearProps: 'transform',
          scrollTrigger: { trigger: ref.current, start, once: true },
        }
      )
    })
    return () => mm.revert()
  }, [ref, start, stagger])
}
