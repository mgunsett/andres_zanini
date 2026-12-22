import { useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { FiArrowUpRight } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Contacto "Tarjetas grandes" ─────────────────────────────────────
// 2x2, toda la tarjeta es el link. Arriba las redes, abajo el representante
// (resaltado en naranja) y marketing. De fondo, el logo de cada uno en gris.

const [instagram, transfermarkt] = playerData.socialMedia
const [agent, marketing] = playerData.contact

const cards = [
  { role: `Directo con ${playerData.name}`, name: instagram.label, detail: instagram.handle, url: instagram.url, icon: instagram.icon },
  { role: 'Ficha profesional', name: transfermarkt.label, detail: 'Trayectoria y valor de mercado', url: transfermarkt.url, image: transfermarkt.image },
  { role: agent.title, name: agent.label, detail: `${agent.handle} · ${agent.scope}`, url: agent.url, image: agent.image, highlight: true },
  { role: marketing.title, name: marketing.label, detail: `${marketing.handle} · ${marketing.scope}`, url: marketing.url, image: marketing.image },
]

function Logo({ card, size }) {
  if (card.icon) return <Box as={card.icon} fontSize={size} />
  return <Image src={card.image} alt="" loading="lazy" w="100%" h="100%" objectFit="contain" />
}

function ContactCard({ card }) {
  const { highlight } = card
  return (
    <Flex
      as="a"
      data-reveal
      href={card.url}
      target="_blank"
      rel="noopener noreferrer"
      position="relative"
      overflow="hidden"
      direction="column"
      justify="space-between"
      minH={{ base: '200px', lg: u(284) }}
      p={{ base: '22px', lg: u(30) }}
      bg={highlight ? 'brand.amber' : 'brand.brown'}
      color={highlight ? 'brand.onAmber' : 'brand.bone'}
      _focusVisible={focusRing}
      sx={fine({
        transition: `background .35s ${EASE}`,
        '&:hover': { bg: highlight ? 'brand.orange' : '#241917' },
        '&:hover .arrow': { transform: 'rotate(45deg)' },
      })}
    >
      <Grid
        aria-hidden="true"
        position="absolute"
        right="-24px"
        bottom="-32px"
        boxSize={{ base: '140px', lg: u(200) }}
        placeItems="center"
        pointerEvents="none"
        opacity={highlight ? 0.22 : 0.08}
        color="brand.amber"
        sx={{ img: { filter: highlight ? 'grayscale(1) brightness(.4)' : 'grayscale(1) brightness(1.6)' } }}
      >
        <Logo card={card} size={{ base: '140px', lg: u(200) }} />
      </Grid>

      <Flex justify="space-between" align="flex-start" position="relative">
        <Grid boxSize={{ base: '64px', lg: u(68) }} p={card.icon ? 0 : '7px'} placeItems="center" overflow="hidden" borderRadius="full"
          bg={highlight ? 'brand.dark' : 'brand.bgRef'} color="brand.amber">
          <Logo card={card} size={{ base: '28px', lg: u(30) }} />
        </Grid>
        <Grid className="arrow" aria-hidden="true" boxSize={{ base: '48px', lg: u(50) }} placeItems="center" borderRadius="full" border="1.5px solid currentColor"
          fontSize="20px" transition={`transform .35s ${EASE}`}>
          <FiArrowUpRight />
        </Grid>
      </Flex>

      <Box position="relative" mt={{ base: 6, lg: u(20) }}>
        <Text fontSize={{ base: '11px', lg: fs(12) }} fontWeight="bold" letterSpacing="0.22em" textTransform="uppercase" color={highlight ? 'inherit' : 'brand.dorado'}>
          {card.role}
        </Text>
        <Text as="h3" mt={{ base: 2, lg: u(8) }} fontWeight="bold" fontSize={{ base: '26px', lg: u(40) }} lineHeight={1.05} textTransform="uppercase">
          {card.name}
        </Text>
        <Text mt={{ base: 2, lg: u(8) }} fontSize={{ base: '14px', lg: fs(15, 11) }} opacity={highlight ? 1 : 0.75}>{card.detail}</Text>
      </Box>
    </Flex>
  )
}

export default function ContactSection() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <Box {...sectionProps} id="contact" ref={sectionRef} px={sectionPx} sx={screenSx}>
      <Box maxW={contentW} mx="auto">
        <SectionHeading eyebrow="Hablemos" title="Contacto" mb={{ base: 7, lg: u(36) }} />
        <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={3}>
          {cards.map((card) => <ContactCard key={card.name} card={card} />)}
        </Grid>
      </Box>
    </Box>
  )
}
