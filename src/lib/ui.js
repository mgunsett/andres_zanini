// Ayudas de estilo compartidas por las secciones
export const EASE = 'cubic-bezier(0.23,1,0.32,1)'
export const EASE_ARRAY = [0.23, 1, 0.32, 1] // la misma curva, para Framer Motion

// Estilos que solo corren con mouse (nunca en táctil): se pasan dentro de `sx`
export const fine = (styles) => ({ '@media (hover: hover) and (pointer: fine)': styles })

// Hover de un hijo cuando el mouse está sobre el padre marcado con `data-group`
export const groupFine = (styles) => fine({ '[data-group]:hover &': styles })

// Animación CSS que se apaga con "reducir movimiento"
export const animate = (animation) => ({ animation, _mediaReduceMotion: { animation: 'none' } })

// Aro de foco visible con teclado
export const focusRing = { outline: '2px solid', outlineColor: 'brand.dorado', outlineOffset: '3px' }

// ─── Escala de escritorio ────────────────────────────────────────────
// `--k` (theme.js) es 1px del diseño de 1440×900 y crece o se achica con el
// ancho y el alto de la ventana. Midiendo todo con u() cada sección entra
// completa en pantalla en cualquier monitor y con cualquier zoom.
export const u = (n) => `calc(${n} * var(--k))`

// Texto en la misma escala, con un mínimo para que siempre se lea
export const fs = (n, min = 10) => `max(${min}px, calc(${n} * var(--k)))`

// Márgenes de cada sección. En escritorio ocupa el alto de la ventana, con el
// contenido centrado; el margen de arriba deja lugar para la barra fija.
export const sectionPx = { base: 5, lg: u(60) }
export const sectionProps = {
  as: 'section',
  bg: 'brand.dark',
  overflow: 'clip',
  pt: { base: 16, lg: `max(72px, ${u(84)})` },
  pb: { base: 16, lg: u(40) },
}
// Escritorio (o tablet) apaisado, y celular apaisado
export const DESKTOP = '@media (min-width: 62em) and (orientation: landscape)'
export const LANDSCAPE = '@media (orientation: landscape) and (max-height: 540px)'

export const screenSx = {
  [DESKTOP]: {
    minHeight: '100svh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    '& > *': { width: '100%' },
  },
}
export const contentW = { base: '1400px', lg: u(1600) }

// Va a una sección con el scroll suave de Lenis (o el nativo si no está)
export function goTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target)
  else target.scrollIntoView({ behavior: 'smooth' })
}
