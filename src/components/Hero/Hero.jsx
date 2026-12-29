import { useEffect } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'
import useMatches from '../../hooks/useMatches'
import useSeasonStats from '../../hooks/useSeasonStats'
import { animate, DESKTOP, EASE, fs, LANDSCAPE, u } from '../../lib/ui'
import MatchBox from './MatchBox'

// ─── Hero "Dorsal gigante" ───────────────────────────────────────────
// El dorsal en contorno ocupa toda la pantalla y el jugador sale por delante.
// Nombre abajo a la izquierda; ficha y partidos a la derecha (en mobile, la
// ficha abajo en tres columnas y los partidos en una franja al pie).
//
// Las props de Chakra son el diseño vertical (celular y tablet). DESKTOP y
// LANDSCAPE ajustan escritorio y celular apaisado, donde también pesa el alto.

const numIn    = keyframes`from{opacity:0;transform:translate(-50%,-46%) scale(1.12)}`
const playerIn = keyframes`from{opacity:0;transform:translate(-50%,8%)}`
const rise     = keyframes`from{opacity:0;transform:translateY(28px)}`
const cue = keyframes`
  0%{transform:scaleY(0);transform-origin:top}
  50%{transform:scaleY(1);transform-origin:top}
  51%{transform-origin:bottom}
  100%{transform:scaleY(0);transform-origin:bottom}`

const riseIn = (delay) => animate(`${rise} 1s ${EASE} ${delay}s both`)

function Number({ filled }) {
  return (
    <Text
      aria-hidden="true"
      position="absolute"
      left="50%"
      top="38%"
      zIndex={filled ? 0 : 1}
      transform="translate(-50%, -50%)"
      fontSize="min(88vh, 150vw)"
      fontWeight="bold"
      lineHeight={0.8}
      color={filled ? 'brand.amber' : 'transparent'}
      opacity={filled ? 0.07 : 0.9}
      userSelect="none"
      {...animate(`${numIn} 1.6s ${EASE} ${filled ? 0.1 : 0}s both`)}
      sx={{
        WebkitTextStroke: filled ? 0 : '2px var(--chakra-colors-brand-amber)',
        [DESKTOP]: { left: '52%', top: '50%', fontSize: 'min(118vh, 92vw)' },
        [LANDSCAPE]: { left: '52%', top: '50%', fontSize: '118vh' },
      }}
    >
      {playerData.number}
    </Text>
  )
}

function Fact({ label, icon, delay, children, ...props }) {
  return (
    <Box borderTop="1px solid" borderColor="#ff6a2b40" pt="10px" {...riseIn(delay)} {...props}>
      <Text mb="6px" fontSize="10px" letterSpacing="0.2em" textTransform="uppercase" color="brand.gray" sx={{ [DESKTOP]: { letterSpacing: '.25em' } }}>
        {label}
      </Text>
      <Flex align="center" gap="6px" fontSize="13px" fontWeight="medium" lineHeight={1.2} color="white"
        sx={{ [DESKTOP]: { fontSize: fs(20, 14), gap: '10px' }, [LANDSCAPE]: { fontSize: '14px' } }}>
        {icon && <Image src={icon} alt="" boxSize="18px" objectFit="contain" sx={{ [DESKTOP]: { width: u(26), height: u(26) } }} />}
        {children}
      </Flex>
    </Box>
  )
}

// "45 PJ · 8.4": totales de API-Football si están, si no los fijos de playerData
function seasonSummary(season) {
  const fixed = (label) => playerData.seasonStats.find((s) => s.label === label)?.value
  const games = season ? season.partidos : fixed('Partidos')
  const rating = season ? season.rating?.toFixed?.(1) : fixed('Valoración')
  return [games != null && `${games} PJ`, rating].filter(Boolean).join(' · ')
}

export default function Hero() {
  const summary = seasonSummary(useSeasonStats())
  const { matches: { last, next }, loading } = useMatches()
  // Mientras cargan se reserva el lugar, así la ficha no salta en escritorio
  const withMatches = loading || Boolean(last || next)

  // La franja de partidos cambia el alto de la página: recalcula las entradas al hacer scroll
  useEffect(() => { ScrollTrigger.refresh() }, [last, next])

  return (
    <Box as="section" id="hero" position="relative">
      <Box
        position="relative"
        h="calc(100 * var(--sv))"
        minH="560px"
        overflow="hidden"
        bg="radial-gradient(70% 60% at 55% 45%, #2A1A16 0%, var(--chakra-colors-brand-dark) 70%)"
        sx={{
          // Alto estable en mobile: svh no cambia cuando el navegador oculta su barra
          '--sv': '1vh',
          '@supports (height: 1svh)': { '--sv': '1svh' },
          [DESKTOP]: { minHeight: '460px' },
          [LANDSCAPE]: { minHeight: '300px' },
        }}
      >
        <Number filled />
        <Number />

        <Image
          src={playerData.image}
          alt={playerData.imageAlt}
          fetchpriority="high"
          position="absolute"
          left="50%"
          bottom="27%"
          zIndex={3}
          transform="translateX(-50%)"
          w="min(98vw, calc(50 * var(--sv)))"
          h="auto"
          maxW="none"
          filter="drop-shadow(0 30px 60px #000a)"
          {...animate(`${playerIn} 1.4s ${EASE} .35s both`)}
          sx={{
            [DESKTOP]: { left: '53%', bottom: 0, width: 'auto', height: 'min(92%, 62vw)' },
            [LANDSCAPE]: { left: '53%', bottom: 0, width: 'auto', height: '88%' },
          }}
        />
        <Box position="absolute" inset="auto 0 0 0" h="50%" zIndex={4} bg="linear-gradient(transparent, var(--chakra-colors-brand-dark) 85%)"
          sx={{ [DESKTOP]: { height: '38%' }, [LANDSCAPE]: { height: '38%' } }} />

        <Box position="absolute" left="20px" right="20px" bottom="calc(14% + 8px)" zIndex={6}
          sx={{ [DESKTOP]: { left: u(60), right: 'auto', bottom: '9%' }, [LANDSCAPE]: { left: '20px', right: 'auto', bottom: '9%' } }}>
          <Text as="h1" fontWeight="bold" lineHeight={0.9} textTransform="uppercase">
            <Text as="span" display="block" fontSize="clamp(28px, 3.2vw, 52px)" letterSpacing="0.06em" color="white" {...riseIn(0.5)}
              sx={{ [DESKTOP]: { fontSize: u(46) }, [LANDSCAPE]: { fontSize: '7vh' } }}>
              {playerData.name}
            </Text>{' '}
            <Text as="span" display="block" fontSize="21vw" letterSpacing="0.01em" color="brand.amber" {...riseIn(0.6)}
              sx={{ [DESKTOP]: { fontSize: u(124) }, [LANDSCAPE]: { fontSize: '19vh' } }}>
              {playerData.fullName}
            </Text>
          </Text>
          <Text mt="14px" display="flex" alignItems="center" gap="12px" fontSize="13px" fontWeight="bold" letterSpacing="0.25em"
            textTransform="uppercase" color="brand.dorado" {...riseIn(0.8)} _before={{ content: '""', w: '40px', h: '2px', bg: 'currentColor' }}>
            {playerData.position}
          </Text>
        </Box>

        <Grid
          position="absolute"
          left="20px"
          right="20px"
          bottom="24px"
          zIndex={6}
          templateColumns="repeat(3, 1fr)"
          gap="10px"
          sx={{
            [DESKTOP]: {
              left: 'auto', right: u(60), width: `max(190px, ${u(250)})`, gridTemplateColumns: '1fr', gap: u(18),
              // Con partidos la ficha sube y ellos ocupan la mitad de abajo
              ...(withMatches ? { bottom: '44%' } : { bottom: 'auto', top: '50%', transform: 'translateY(-50%)' }),
            },
            [LANDSCAPE]: {
              left: 'auto', right: '20px', top: '56%', bottom: 'auto', transform: 'translateY(-50%)',
              width: '160px', gridTemplateColumns: '1fr', gap: '10px',
            },
          }}
        >
          <Fact label="Dorsal" delay={0.7} display="none" sx={{ [DESKTOP]: { display: 'block' } }}>
            <Text as="span" fontSize={u(40)} fontWeight="bold" lineHeight={1.1} color="brand.amber">#{playerData.number}</Text>
          </Fact>
          <Fact label="Club" icon={playerData.logoCurrentClub} delay={0.8}>{playerData.currentClub}</Fact>
          <Fact label="Nacionalidad" icon={playerData.nationalityFlag} delay={0.9}>{playerData.nationality}</Fact>
          {summary && <Fact label="Temporada" delay={1}>{summary}</Fact>}
        </Grid>

        <Box aria-hidden="true" display="none" position="absolute" left="50%" bottom="22px" transform="translateX(-50%)" zIndex={7}
          fontSize="10px" letterSpacing="0.3em" color="brand.gray" sx={{ [DESKTOP]: { display: 'block' } }}
          _after={{ content: '""', display: 'block', w: '1px', h: '28px', mt: 2, mx: 'auto', bg: 'brand.amber', ...animate(`${cue} 1.8s ${EASE} infinite`) }}>
          SCROLL
        </Box>
      </Box>

      <MatchBox
        last={last}
        next={next}
        {...riseIn(0.2)}
        sx={{
          [DESKTOP]: {
            position: 'absolute', top: `calc(56% + ${u(18)})`, right: u(60), zIndex: 6,
            width: `max(190px, ${u(250)})`, gridTemplateColumns: '1fr', gap: u(18), padding: 0,
          },
        }}
      />
    </Box>
  )
}
