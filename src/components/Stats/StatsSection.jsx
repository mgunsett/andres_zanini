import { useEffect, useRef } from 'react'
import { Box, Grid, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import useSeasonStats from '../../hooks/useSeasonStats'
import { seasonTiles, seasonTitle } from '../../lib/seasonTiles'
import { contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

// ─── Estadísticas "Radar central" ────────────────────────────────────
// Radar de atributos al centro con la media, números de la temporada a los
// costados y ficha del perfil al pie. Con totales de API-Football los números
// son los de la temporada en curso; si no, los fijos de playerData.

const C = 200      // centro del radar
const R = 140      // radio del anillo de 100
const MIN = 50     // la escala arranca en 50 para que se noten las diferencias
const ACCENT = 'var(--chakra-colors-brand-amber)'

function point(i, n, value) {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n
  const r = (R * (value - MIN)) / (100 - MIN)
  return [C + r * Math.cos(angle), C + r * Math.sin(angle)]
}

function Radar({ stats }) {
  const n = stats.length
  const shape = (fn) => stats.map((s, i) => fn(s, i).join(',')).join(' ')
  const label = stats.map((s) => `${s.label} ${s.value}`).join(', ')

  return (
    <Box as="svg" viewBox="-130 -10 660 420" w="100%" h="auto" display="block" overflow="visible" role="img" aria-label={`Radar de atributos: ${label}`}>
      {[60, 70, 80, 90, 100].map((v) => (
        <polygon key={v} points={shape((_, i) => point(i, n, v))} fill="none" stroke={ACCENT} strokeOpacity={v === 100 ? 0.4 : 0.1} />
      ))}
      {stats.map((s, i) => {
        const [x, y] = point(i, n, 100)
        return <line key={s.label} x1={C} y1={C} x2={x} y2={y} stroke={ACCENT} strokeOpacity={0.1} />
      })}
      <polygon
        className="radar-shape"
        points={shape((s, i) => point(i, n, s.value))}
        fill={ACCENT}
        fillOpacity="0.9"
        stroke={ACCENT}
        strokeWidth="2"
      />
      {stats.map((s, i) => {
        const [x, y] = point(i, n, 118)
        const anchor = Math.abs(x - C) < 5 ? 'middle' : x > C ? 'start' : 'end'
        return (
          <g key={s.label} fontWeight="700" textAnchor={anchor}>
            <text className="radar-label" x={x} y={y}>{s.label.toUpperCase()}</text>
            <text className="radar-value" x={x} y={y} dy="1.15em">{s.value}</text>
          </g>
        )
      })}
    </Box>
  )
}

function SeasonNumber({ stat, align }) {
  return (
    <Box data-reveal pb={{ base: 5, lg: u(18) }} borderBottom="1px solid" borderColor="brand.amberLight" textAlign={align} sx={{ '&:last-of-type': { border: 0, pb: 0 } }}>
      <Text
        fontFamily="heading"
        fontWeight="bold"
        fontSize={{ base: '40px', lg: u(76) }}
        lineHeight={0.95}
        color={stat.highlight ? 'brand.dorado' : 'brand.bone'}
        sx={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {stat.value}
      </Text>
      <Text mt={1} fontSize={{ base: '11px', lg: fs(12) }} letterSpacing={{ base: '0.16em', lg: '0.24em' }} color="brand.gray" textTransform="uppercase">
        {stat.label}
      </Text>
    </Box>
  )
}

export default function StatsSection() {
  const sectionRef = useRef(null)
  const radarRef = useRef(null)
  const season = useSeasonStats()
  useReveal(sectionRef)

  const { stats } = playerData
  const average = Math.round(stats.reduce((sum, s) => sum + s.value, 0) / stats.length)
  const numbers = season ? seasonTiles(season) : playerData.seasonStats
  const half = Math.ceil(numbers.length / 2)

  const profile = [
    { label: 'Posición', value: playerData.position },
    { label: 'Pie',      value: playerData.foot },
    { label: 'Edad',     value: `${playerData.age} años` },
    { label: 'Altura',   value: playerData.height },
    { label: 'Peso',     value: playerData.weight },
    { label: 'Origen',   value: playerData.birthPlace.split(',')[0] },
  ]

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        radarRef.current.querySelector('.radar-shape'),
        { scale: 0.3, opacity: 0, svgOrigin: `${C} ${C}` },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: radarRef.current, start: 'top 75%', once: true },
        }
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <Box {...sectionProps} id="estadisticas" ref={sectionRef} px={sectionPx} sx={screenSx}>
      <Box maxW={contentW} mx="auto">
        <SectionHeading eyebrow={seasonTitle(season, playerData.seasonLabel)} title="Estadísticas" mb={{ base: 7, lg: u(36) }} />

        <Grid templateColumns={{ base: '1fr 1fr', lg: `1fr ${u(620)} 1fr` }} gap={{ base: 5, lg: u(36) }} alignItems="center">
          <Grid gap={{ base: 5, lg: u(22) }} alignSelf={{ base: 'start', lg: 'center' }}>
            {numbers.slice(0, half).map((s) => <SeasonNumber key={s.label} stat={s} />)}
          </Grid>

          <Box
            ref={radarRef}
            position="relative"
            gridColumn={{ base: '1 / -1', lg: 'auto' }}
            gridRow={{ base: 1, lg: 'auto' }}
            w="100%"
            maxW={{ base: '520px', lg: 'none' }}
            mx="auto"
            mb={{ base: 2, lg: 0 }}
            sx={{
              '.radar-label': { fontSize: { base: '17px', lg: '14px' }, letterSpacing: { base: '.04em', lg: '.08em' }, fill: 'brand.gray2' },
              '.radar-value': { fontSize: { base: '21px', lg: '19px' }, fill: 'brand.amber' },
            }}
          >
            <Radar stats={stats} />
            <Box position="absolute" left="50%" top="50%" transform="translate(-50%,-50%)" textAlign="center" pointerEvents="none" color="brand.onAmber">
              <Text fontFamily="heading" fontWeight="bold" fontSize={{ base: '48px', lg: u(76) }} lineHeight={0.9}>{average}</Text>
              <Text fontSize={{ base: '10px', lg: fs(11, 8) }} fontWeight="bold" letterSpacing="0.24em">MEDIA</Text>
            </Box>
          </Box>

          <Grid gap={{ base: 5, lg: u(22) }} alignSelf={{ base: 'start', lg: 'center' }}>
            {numbers.slice(half).map((s) => <SeasonNumber key={s.label} stat={s} align={{ base: 'left', lg: 'right' }} />)}
          </Grid>
        </Grid>

        {/* Ficha del perfil, al pie */}
        <Grid
          as="dl"
          data-reveal
          mt={{ base: 9, lg: u(40) }}
          templateColumns={{ base: 'repeat(2, 1fr)', lg: 'repeat(6, auto)' }}
          borderTop="2px solid"
          borderColor="brand.amber"
          bgGradient="linear(to-b, brand.brown, transparent)"
        >
          {profile.map((p, i) => (
            <Box
              key={p.label}
              px={{ base: 4, lg: u(20) }}
              py={{ base: '14px', lg: u(18) }}
              borderLeft={{ base: i % 2 ? '1px solid' : 'none', lg: i ? '1px solid' : 'none' }}
              borderTop={{ base: i > 1 ? '1px solid' : 'none', lg: 'none' }}
              // por breakpoint: si no, el borde de lg pisa el color
              borderColor={{ base: 'brand.amberLight', lg: 'brand.amberLight' }}
            >
              <Text as="dt" fontSize={{ base: '10px', lg: fs(11) }} fontWeight="bold" letterSpacing="0.24em" textTransform="uppercase" color="brand.gray">
                {p.label}
              </Text>
              <Text as="dd" mt={{ base: 2, lg: u(8) }} fontWeight="bold" fontSize={{ base: '18px', lg: fs(22, 14) }} lineHeight={1.2} color={i === 0 ? 'brand.amber' : 'brand.bone'}>
                {p.value}
              </Text>
            </Box>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}
