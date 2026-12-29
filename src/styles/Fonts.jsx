import { Global } from '@emotion/react'
import extralight from '@assets/fonts/Technor-Extralight.woff2'
import light from '@assets/fonts/Technor-Light.woff2'
import regular from '@assets/fonts/Technor-Regular.woff2'
import medium from '@assets/fonts/Technor-Medium.woff2'
import bold from '@assets/fonts/Technor-Bold.woff2'

// Technor (https://www.fontshare.com/fonts/technor). Cada peso se registra dos
// veces: dentro de la familia 'Technor', para usarlo con fontWeight, y con nombre
// propio ('Technor-Bold', etc.), para usarlo solo con fontFamily.
const WEIGHTS = [
  { name: 'Extralight', weight: 200, src: extralight },
  { name: 'Light',      weight: 300, src: light },
  { name: 'Regular',    weight: 400, src: regular },
  { name: 'Medium',     weight: 500, src: medium },
  { name: 'Bold',       weight: 700, src: bold },
]

const face = (fontFamily, fontWeight, src) => ({
  '@font-face': { fontFamily, fontWeight, fontStyle: 'normal', fontDisplay: 'swap', src: `url(${src}) format('woff2')` },
})

const styles = WEIGHTS.flatMap(({ name, weight, src }) => [
  face('Technor', weight, src),
  face(`Technor-${name}`, 400, src),
])

export default function Fonts() {
  return <Global styles={styles} />
}
