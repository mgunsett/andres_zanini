import { useCallback, useRef, useState } from 'react'
import { AspectRatio, Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaPlay } from 'react-icons/fa'
import { FiX } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useOverlay from '../../hooks/useOverlay'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Videos "Temporadas" ─────────────────────────────────────────────
// Cada video bajo su año gigante, con el escudo del club. El primero (el más
// reciente) va relleno y los demás en contorno. Se abren en un visor propio.

const MotionBox = motion(Box)

function SeasonVideo({ video, first, onOpen }) {
  return (
    <Box data-reveal>
      <Flex align="flex-end" justify="space-between" pb={{ base: 3, lg: u(12) }} mb={{ base: 4, md: '18px', lg: u(18) }} borderBottom="1px solid" borderColor="brand.amberLight">
        <Text
          aria-hidden="true"
          fontFamily="heading"
          fontWeight="bold"
          fontSize={{ base: '96px', md: '10vw', lg: u(130) }}
          lineHeight={0.85}
          color={first ? 'brand.amber' : 'transparent'}
          sx={first ? undefined : { WebkitTextStroke: '1.5px var(--chakra-colors-brand-amber)' }}
        >
          '{video.year}
        </Text>
        <Box textAlign="right">
          <Image src={video.clubLogo} alt="" boxSize={{ base: '40px', lg: u(46) }} objectFit="contain" ml="auto" loading="lazy" />
          <Text mt={{ base: 2, lg: u(8) }} ml="auto" maxW={{ base: 'none', md: '13ch', xl: 'none' }} fontSize="11px" letterSpacing="0.16em" color="brand.gray" textTransform="uppercase">{video.club}</Text>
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
          aspectRatio: { base: '4 / 4.4', md: '4 / 5', lg: 'auto' },
          height: { lg: u(440) },
          ...fine({
            '&:hover .cover': { transform: 'scale(1.05)' },
            '&:hover .play': { transform: 'scale(1.1)' },
          }),
        }}
      >
        <Image className="cover" src={video.cover} alt="" loading="lazy" w="100%" h="100%" objectFit="cover" objectPosition="50% 20%" transition={`transform .6s ${EASE}`} />
        <Box position="absolute" inset={0} bg="linear-gradient(transparent 50%, rgba(11,8,9,0.94))" />
        <Flex
          className="play"
          position="absolute"
          top={4}
          right={4}
          boxSize={{ base: '54px', lg: fs(56, 40) }}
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
          <Text fontWeight="bold" fontSize={{ base: '22px', lg: fs(23, 16) }} textTransform="uppercase" lineHeight={1.05}>{video.title}</Text>
          <Text mt={1} fontSize={{ base: '12px', lg: fs(13, 11) }} color="brand.boneWarm">{video.league}</Text>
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
    <Box {...sectionProps} id="videos" ref={sectionRef} px={sectionPx} sx={screenSx}>
      <Box maxW={contentW} mx="auto">
        <SectionHeading eyebrow="Highlights por temporada" title="Videos" mb={{ base: 7, lg: u(36) }} />
        <Grid templateColumns={{ base: '1fr', md: `repeat(${Math.min(videos.length, 3)}, minmax(0, 1fr))` }} gap={{ base: 10, md: 5, lg: u(28) }}>
          {videos.map((v, i) => <SeasonVideo key={v.id} video={v} first={i === 0} onOpen={setVideo} />)}
        </Grid>
      </Box>

      <AnimatePresence>
        {video && <VideoModal key={video.id} video={video} onClose={close} />}
      </AnimatePresence>
    </Box>
  )
}
