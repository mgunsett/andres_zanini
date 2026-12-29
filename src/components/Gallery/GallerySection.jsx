import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Flex, Image, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useOverlay from '../../hooks/useOverlay'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Galería "Carriles" ──────────────────────────────────────────────
// Dos filas de fotos que corren solas en sentidos opuestos. Se frenan con el
// mouse (o al tabular) y cualquier foto se abre en el visor.

const MotionBox = motion(Box)

const slide = keyframes`to { transform: translateX(-100%); }`
const FADE = 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)'

function Photo({ photo, wide, hidden, onOpen }) {
  return (
    <Box
      as="button"
      type="button"
      data-group
      tabIndex={hidden ? -1 : 0}
      aria-label={`Ampliar foto: ${photo.alt}`}
      onClick={() => onOpen(photo)}
      flexShrink={0}
      h={{ base: '46vw', md: '22vw', lg: u(268) }}
      overflow="hidden"
      bg="black"
      cursor="zoom-in"
      _focusVisible={{ ...focusRing, outlineOffset: '-2px' }}
      sx={{ aspectRatio: wide ? '16 / 11' : '4 / 5' }}
    >
      <Image
        src={photo.src}
        alt=""
        loading="lazy"
        draggable={false}
        w="100%"
        h="100%"
        objectFit="cover"
        objectPosition="50% 25%"
        sx={fine({
          filter: 'grayscale(.6) brightness(.8)',
          transition: `filter .4s ${EASE}, transform .7s ${EASE}`,
          '[data-group]:hover &, [data-group]:focus-visible &': { filter: 'none', transform: 'scale(1.04)' },
        })}
      />
    </Box>
  )
}

function Lane({ photos, reverse, duration, onOpen }) {
  // La segunda pista es la copia que cierra el bucle: oculta para lectores y teclado
  const track = (copy) => (
    <Flex
      aria-hidden={copy || undefined}
      flexShrink={0}
      gap="10px"
      pr="10px"
      animation={`${slide} ${duration}s linear infinite ${reverse ? 'reverse' : 'normal'}`}
      _mediaReduceMotion={{ animation: 'none', display: copy ? 'none' : 'flex' }}
    >
      {photos.map((p, i) => <Photo key={p.id} photo={p} wide={i % 3 === 1} hidden={copy} onOpen={onOpen} />)}
    </Flex>
  )
  return (
    <Flex
      overflow="hidden"
      mb="10px"
      _mediaReduceMotion={{ overflowX: 'auto' }}
      sx={{
        maskImage: FADE,
        WebkitMaskImage: FADE,
        '&:focus-within > *': { animationPlayState: 'paused' },
        ...fine({ '&:hover > *': { animationPlayState: 'paused' } }),
      }}
    >
      {track(false)}
      {track(true)}
    </Flex>
  )
}

function Viewer({ photos, index, onClose, onMove }) {
  const panelRef = useRef(null)
  const touchX = useRef(0)
  const photo = photos[index]
  useOverlay(true, onClose, panelRef)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onMove])

  const button = {
    as: 'button',
    type: 'button',
    position: 'absolute',
    boxSize: '46px',
    align: 'center',
    justify: 'center',
    borderRadius: 'full',
    border: '1.5px solid',
    borderColor: 'brand.amber',
    color: 'brand.amber',
    bg: 'brand.dark',
    fontSize: '20px',
    zIndex: 1,
    _focusVisible: focusRing,
  }
  const side = { top: { base: 'auto', md: 'calc(50% - 23px)' }, bottom: { base: 3, md: 'auto' } }
  const move = (dir) => (e) => { e.stopPropagation(); onMove(dir) }

  return (
    <MotionBox
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Foto ampliada"
      position="fixed"
      inset={0}
      zIndex={2000}
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={{ base: 3, md: '80px' }}
      py={{ base: '76px', md: '60px' }}
      bg="rgba(11,8,9,0.95)"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) onMove(dx < 0 ? 1 : -1)
      }}
    >
      <Flex {...button} top={4} right={4} aria-label="Cerrar" onClick={onClose}><FiX /></Flex>
      <Flex {...button} {...side} left={4} aria-label="Foto anterior" onClick={move(-1)}><FiChevronLeft /></Flex>
      <Flex {...button} {...side} right={4} aria-label="Foto siguiente" onClick={move(1)}><FiChevronRight /></Flex>
      <MotionBox
        key={photo.id}
        as="img"
        src={photo.src}
        alt={photo.alt}
        maxW="100%"
        maxH="100%"
        objectFit="contain"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        onClick={(e) => e.stopPropagation()}
      />
      <Text aria-live="polite" position="absolute" bottom="24px" left="70px" right="70px" textAlign="center" fontSize="13px" color="brand.gray2" pointerEvents="none">
        {index + 1} / {photos.length}
      </Text>
    </MotionBox>
  )
}

export default function GallerySection() {
  const photos = playerData.gallery
  const sectionRef = useRef(null)
  const [index, setIndex] = useState(null)
  useReveal(sectionRef)

  const half = Math.ceil(photos.length / 2)
  const clubs = [...new Set(photos.map((p) => p.club))]
  const open = (photo) => setIndex(photos.indexOf(photo))
  const close = useCallback(() => setIndex(null), [])
  const move = useCallback((dir) => setIndex((i) => (i + dir + photos.length) % photos.length), [photos.length])

  return (
    <Box {...sectionProps} id="galeria" ref={sectionRef} sx={screenSx}>
      <Box px={sectionPx} mb={{ base: 7, lg: u(36) }}>
        <SectionHeading eyebrow="Fotos" title="Galería" maxW={contentW} mx="auto" />
      </Box>

      <Lane photos={photos.slice(0, half)} duration={70} onOpen={open} />
      <Lane photos={photos.slice(half)} duration={80} reverse onOpen={open} />

      <Flex gap={6} justify="center" wrap="wrap" mt={{ base: 6, lg: u(22) }} px={5} fontSize={{ base: '11px', lg: fs(12) }} letterSpacing="0.2em" textTransform="uppercase" color="brand.gray">
        {clubs.map((club) => (
          <Text as="span" key={club}>
            <Text as="b" color="brand.amber">{photos.filter((p) => p.club === club).length}</Text> {club}
          </Text>
        ))}
      </Flex>

      <AnimatePresence>
        {index !== null && <Viewer photos={photos} index={index} onClose={close} onMove={move} />}
      </AnimatePresence>
    </Box>
  )
}
