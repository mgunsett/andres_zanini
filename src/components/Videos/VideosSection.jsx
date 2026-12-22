import { useCallback, useRef, useState } from 'react'
import { AspectRatio, Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaPlay } from 'react-icons/fa'
import { FiX } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useOverlay from '../../hooks/useOverlay'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, sectionPx, sectionPy } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Videos "Temporadas" ─────────────────────────────────────────────
// Cada video bajo su año gigante, con el escudo del club. El primero (el más
// reciente) va relleno y los demás en contorno. Se abren en un visor propio.

const MotionBox = motion(Box)

function SeasonVideo({ video, first, onOpen }) {
  return (
    <Box data-reveal>
      <Flex align="flex-end" justify="space-between" pb={3} mb={{ base: 4, md: '18px' }} borderBottom="1px solid" borderColor="brand.amberLight">
        <Text
          aria-hidden="true"
          fontFamily="heading"
          fontWeight="bold"
          fontSize={{ base: '96px', md: 'clamp(70px, 10vw, 150px)' }}
          lineHeight={0.85}
          color={first ? 'brand.amber' : 'transparent'}
          sx={first ? undefined : { WebkitTextStroke: '1.5px var(--chakra-colors-brand-amber)' }}
        >
          '{video.year}
        </Text>
        <Box textAlign="right">
          <Image src={video.clubLogo} alt="" boxSize="40px" objectFit="contain" ml="auto" loading="lazy" />
          <Text mt={2} ml="auto" maxW={{ base: 'none', md: '13ch', xl: 'none' }} fontSize="11px" letterSpacing="0.16em" color="brand.gray" textTransform="uppercase">{video.club}</Text>
        </Box>
      </Flex>

      <Box
        as="button"
        type="button"
        onClick={() => onOpen(video)}
        aria-label={`Ver video: ${video.title}, ${video.club}`}
        position="relative"
        display="block"
        w="100%"
        overflow="hidden"
        bg="black"
        color="white"
        textAlign="left"
        _focusVisible={focusRing}
        sx={{
          aspectRatio: { base: '4 / 4.4', md: '4 / 5' },
          ...fine({
            '&:hover .cover': { transform: 'scale(1.05)' },
            '&:hover .play': { transform: 'scale(1.1)' },
          }),
        }}
      >
        <Image className="cover" src={video.cover} alt="" loading="lazy" w="100%" h="100%" objectFit="cover" transition={`transform .6s ${EASE}`} />
        <Box position="absolute" inset={0} bg="linear-gradient(transparent 50%, rgba(11,8,9,0.94))" />
        <Flex
          className="play"
          position="absolute"
          top={4}
          right={4}
          boxSize="54px"
          borderRadius="full"
          align="center"
          justify="center"
          bg="rgba(11,8,9,0.8)"
          border="1.5px solid"
          borderColor="white"
          transition={`transform .3s ${EASE}`}
        >
          <Box as={FaPlay} fontSize="16px" ml="3px" />
        </Flex>
        <Box position="absolute" left="18px" right="18px" bottom={4}>
          <Text fontWeight="bold" fontSize="22px" textTransform="uppercase" lineHeight={1.05}>{video.title}</Text>
          <Text mt={1} fontSize="12px" color="brand.boneWarm">{video.league}</Text>
        </Box>
      </Box>
    </Box>
  )
}

function VideoModal({ video, onClose }) {
  const panelRef = useRef(null)
  useOverlay(true, onClose, panelRef)

  return (
    <MotionBox
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      position="fixed"
      inset={0}
      zIndex={2000}
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={{ base: 4, md: 8 }}
      bg="rgba(11,8,9,0.95)"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <Flex
        as="button"
        type="button"
        aria-label="Cerrar video"
        onClick={onClose}
        position="absolute"
        top={4}
        right={4}
        zIndex={1}
        boxSize="46px"
        align="center"
        justify="center"
        borderRadius="full"
        border="1.5px solid"
        borderColor="brand.amber"
        color="brand.amber"
        bg="brand.dark"
        fontSize="22px"
        _focusVisible={focusRing}
      >
        <FiX />
      </Flex>
      <MotionBox
        // El ancho sale del alto disponible para que el reel 9:16 entre entero
        w="min(100%, 420px, calc((100vh - 64px) * 0.5625))"
        overflow="hidden"
        borderRadius="16px"
        bg="black"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
      >
        <AspectRatio ratio={9 / 16}>
          <iframe
            src={`https://www.instagram.com/reel/${video.instagramId}/embed`}
            title={video.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </AspectRatio>
      </MotionBox>
    </MotionBox>
  )
}

export default function VideosSection() {
  const { videos } = playerData
  const sectionRef = useRef(null)
  const [video, setVideo] = useState(null)
  const close = useCallback(() => setVideo(null), [])
  useReveal(sectionRef)

  return (
    <Box as="section" id="videos" ref={sectionRef} bg="brand.dark" px={sectionPx} py={sectionPy} overflow="clip">
      <Box maxW="1400px" mx="auto">
        <SectionHeading eyebrow="Highlights por temporada" title="Videos" mb={{ base: 7, lg: '44px' }} />
        <Grid templateColumns={{ base: '1fr', md: `repeat(${Math.min(videos.length, 3)}, minmax(0, 1fr))` }} gap={{ base: 10, md: 5, lg: 7 }}>
          {videos.map((v, i) => <SeasonVideo key={v.id} video={v} first={i === 0} onOpen={setVideo} />)}
        </Grid>
      </Box>

      <AnimatePresence>
        {video && <VideoModal key={video.id} video={video} onClose={close} />}
      </AnimatePresence>
    </Box>
  )
}
