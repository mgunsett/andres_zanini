// Ayudas de estilo compartidas por las secciones
export const EASE = 'cubic-bezier(0.23,1,0.32,1)'
export const EASE_ARRAY = [0.23, 1, 0.32, 1] // la misma curva, para Framer Motion

// Estilos que solo corren con mouse (nunca en táctil): se pasan dentro de `sx`
export const fine = (styles) => ({ '@media (hover: hover) and (pointer: fine)': styles })

// Aro de foco visible con teclado
export const focusRing = { outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '3px' }

// Márgenes de cada sección
export const sectionPx = { base: 5, lg: '60px' }
export const sectionPy = { base: 16, lg: 24 }

// Va a una sección con el scroll suave de Lenis (o el nativo si no está)
export function goTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target)
  else target.scrollIntoView({ behavior: 'smooth' })
}
