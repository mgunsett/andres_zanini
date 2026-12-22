import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'

// Comportamiento común de menú, visor de fotos y video a pantalla completa:
// frena el scroll, cierra con Escape, deja el foco adentro y al cerrar lo
// devuelve a donde estaba. `extraRef` suma un botón que vive fuera del panel.
export default function useOverlay(open, onClose, panelRef, extraRef) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const back = document.activeElement
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    window.__lenis?.stop()
    root.style.overflow = 'hidden'

    const items = () => [
      ...(extraRef?.current ? [extraRef.current] : []),
      ...(panelRef.current?.querySelectorAll(FOCUSABLE) ?? []),
    ]
    if (!extraRef) items()[0]?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') { closeRef.current(); return }
      if (e.key !== 'Tab') return
      const list = items()
      if (!list.length) return
      const i = list.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus() }
      else if (!e.shiftKey && (i === -1 || i === list.length - 1)) { e.preventDefault(); list[0].focus() }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = prevOverflow
      window.__lenis?.start()
      back?.focus?.({ preventScroll: true })
    }
  }, [open, panelRef, extraRef])
}
