import { Box, Image, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { playerData } from '../../data/playerData'
import useSeasonStats from '../../hooks/useSeasonStats'
import { EASE, fs, u } from '../../lib/ui'

// ─── Hero "Dorsal gigante" ───────────────────────────────────────────
// El dorsal en contorno ocupa toda la pantalla y el jugador sale por delante.
// Nombre abajo a la izquierda y ficha a la derecha (abajo, en tres columnas,
// en mobile).

const numIn    = keyframes`from{opacity:0;transform:translate(-50%,-46%) scale(1.12)}`
const playerIn = keyframes`from{opacity:0;transform:translate(-50%,8%)}`
const rise     = keyframes`from{opacity:0;transform:translateY(28px)}`
const cue = keyframes`
  0%{transform:scaleY(0);transform-origin:top}
  50%{transform:scaleY(1);transform-origin:top}
  51%{transform-origin:bottom}
  100%{transform:scaleY(0);transform-origin:bottom}`

const riseIn = (delay) => ({ animation: `${rise} 1s ${EASE} ${delay}s both` })

const LANDSCAPE = '@media (orientation: landscape) and (max-height: 540px)'

const heroSx = {
  // Alto estable en mobile: svh no cambia cuando el navegador oculta su barra
  '--sv': '1vh',
  '@supports (height: 1svh)': { '--sv': '1svh' },
  position: 'relative',
  height: 'calc(100 * var(--sv))',
  minHeight: '560px',
  overflow: 'hidden',
  background: 'radial-gradient(70% 60% at 55% 45%, #2A1A16 0%, var(--chakra-colors-brand-dark) 70%)',

  '.num': {
    position: 'absolute', left: '50%', top: '38%', zIndex: 1,
    transform: 'translate(-50%,-50%)',
    fontWeight: 700, lineHeight: 0.8, fontSize: 'min(88vh, 150vw)',
    color: 'transparent', WebkitTextStroke: '2px var(--chakra-colors-brand-amber)', opacity: 0.9,
    userSelect: 'none', animation: `${numIn} 1.6s ${EASE} both`,
  },
  '.num.fill': { zIndex: 0, color: 'brand.amber', WebkitTextStroke: 0, opacity: 0.07, animationDelay: '.1s' },
  '.player': {
    position: 'absolute', left: '50%', bottom: '27%', zIndex: 3, transform: 'translateX(-50%)',
    width: 'min(98vw, calc(50 * var(--sv)))', height: 'auto', maxWidth: 'none',
    filter: 'drop-shadow(0 30px 60px #000a)', animation: `${playerIn} 1.4s ${EASE} .35s both`,
  },
  '.shade': {
    position: 'absolute', inset: 'auto 0 0 0', height: '50%', zIndex: 4,
    background: 'linear-gradient(transparent, var(--chakra-colors-brand-dark) 85%)',
  },
  '.name': { position: 'absolute', left: '20px', right: '20px', bottom: 'calc(14% + 8px)', zIndex: 6 },
  '.n1, .n2': { display: 'block' },
  '.n1': { fontSize: 'clamp(28px, 3.2vw, 52px)', letterSpacing: '.06em', color: 'white' },
  '.n2': { fontSize: '21vw', letterSpacing: '.01em', color: 'brand.amber' },
  '.ficha': {
    position: 'absolute', left: '20px', right: '20px', bottom: '24px', zIndex: 6,
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px',
  },
  '.row': { borderTop: '1px solid #ff6a2b40', paddingTop: '10px' },
  '.row small': { display: 'block', marginBottom: '6px', fontSize: '10px', letterSpacing: '.2em', textTransform: 'uppercase', color: 'brand.gray' },
  '.row strong': { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 500, lineHeight: 1.2, color: 'white' },
  '.row img': { width: '18px', height: '18px', objectFit: 'contain' },
  '.row.dorsal, .cue': { display: 'none' },

  '@media (min-width: 62em) and (orientation: landscape)': {
    minHeight: '460px',
    '.num': { left: '52%', top: '50%', fontSize: 'min(118vh, 92vw)' },
    '.player': { left: '53%', bottom: 0, width: 'auto', height: 'min(92%, 62vw)' },
    '.shade': { height: '38%' },
    '.name': { left: u(60), right: 'auto', bottom: '9%' },
    '.n1': { fontSize: u(46) },
    '.n2': { fontSize: u(124) },
    '.ficha': {
      left: 'auto', right: u(60), top: '50%', bottom: 'auto', transform: 'translateY(-50%)',
      width: `max(180px, ${u(230)})`, gridTemplateColumns: '1fr', gap: u(22),
    },
    '.row small': { letterSpacing: '.25em' },
    '.row strong': { fontSize: fs(20, 14), gap: '10px' },
    '.row img': { width: u(26), height: u(26) },
    '.row.dorsal': { display: 'block' },
    '.cue': { display: 'block' },
  },

  // Celular en horizontal: versión compacta del layout de escritorio
  [LANDSCAPE]: {
    minHeight: '300px',
    '.num': { left: '52%', top: '50%', fontSize: '118vh' },
    '.player': { left: '53%', bottom: 0, width: 'auto', height: '88%' },
    '.shade': { height: '38%' },
    '.name': { left: '20px', right: 'auto', bottom: '9%' },
    '.n1': { fontSize: '7vh' },
    '.n2': { fontSize: '19vh' },
    '.ficha': {
      left: 'auto', right: '20px', top: '56%', bottom: 'auto', transform: 'translateY(-50%)',
      width: '160px', gridTemplateColumns: '1fr', gap: '10px',
    },
    '.row strong': { fontSize: '14px' },
    '.row img': { width: '18px', height: '18px' },
    '.row.dorsal, .cue': { display: 'none' },
  },

  '@media (prefers-reduced-motion: reduce)': { '&, & *, & *::after': { animation: 'none !important' } },
}

// "45 PJ · 8.4": totales de API-Football si están, si no los fijos de playerData
function seasonSummary(season) {
  const fixed = (label) => playerData.seasonStats.find((s) => s.label === label)?.value
  const games = season ? season.partidos : fixed('Partidos')
  const rating = season ? season.rating?.toFixed?.(1) : fixed('Valoración')
  return [games != null && `${games} PJ`, rating].filter(Boolean).join(' · ')
}

export default function Hero() {
  const season = useSeasonStats()
  const summary = seasonSummary(season)

  return (
    <Box as="section" id="hero" sx={heroSx}>
      <div className="num fill" aria-hidden="true">{playerData.number}</div>
      <div className="num" aria-hidden="true">{playerData.number}</div>
      <Image className="player" src={playerData.image} alt={playerData.imageAlt} fetchpriority="high" />
      <div className="shade" />

      <div className="name">
        <Box as="h1" fontWeight="bold" lineHeight={0.9} textTransform="uppercase">
          <Box as="span" className="n1" sx={riseIn(0.5)}>{playerData.name}</Box>{' '}
          <Box as="span" className="n2" sx={riseIn(0.6)}>{playerData.fullName}</Box>
        </Box>
        <Text mt="14px" display="flex" alignItems="center" gap="12px" fontSize="13px" fontWeight="bold" letterSpacing="0.25em"
          textTransform="uppercase" color="brand.dorado" sx={riseIn(0.8)} _before={{ content: '""', w: '40px', h: '2px', bg: 'currentColor' }}>
          {playerData.position}
        </Text>
      </div>

      <div className="ficha">
        <Box className="row dorsal" sx={riseIn(0.7)}>
          <small>Dorsal</small>
          <Text as="span" fontSize={u(40)} fontWeight="bold" lineHeight={1.1} color="brand.amber">#{playerData.number}</Text>
        </Box>
        <Box className="row" sx={riseIn(0.8)}>
          <small>Club</small>
          <strong><img src={playerData.logoCurrentClub} alt="" />{playerData.currentClub}</strong>
        </Box>
        <Box className="row" sx={riseIn(0.9)}>
          <small>Nacionalidad</small>
          <strong><img src={playerData.nationalityFlag} alt="" />{playerData.nationality}</strong>
        </Box>
        {summary && (
          <Box className="row" sx={riseIn(1)}>
            <small>Temporada</small>
            <strong>{summary}</strong>
          </Box>
        )}
      </div>

      <Box className="cue" aria-hidden="true" position="absolute" left="50%" bottom="22px" transform="translateX(-50%)" zIndex={7}
        fontSize="10px" letterSpacing="0.3em" color="brand.gray"
        _after={{ content: '""', display: 'block', w: '1px', h: '28px', mt: 2, mx: 'auto', bg: 'brand.amber', animation: `${cue} 1.8s ${EASE} infinite` }}>
        SCROLL
      </Box>
    </Box>
  )
}
