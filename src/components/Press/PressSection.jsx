import { useRef } from 'react'
import { Box, Grid, Image, Text } from '@chakra-ui/react'
import { FiArrowUpRight } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Prensa "Titulares" ──────────────────────────────────────────────
// Lista editorial: logo del medio, fecha y titular. Toda la fila es el link
// y con el mouse se pinta de naranja.

function Headline({ note }) {
  return (
    <Box as="li" data-reveal listStyleType="none">
      <Grid
        as="a"
        href={note.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Leer en ${note.outlet}: ${note.title}`}
        templateColumns={{ base: '48px 1fr 40px', lg: `${u(72)} ${u(190)} 1fr ${u(56)}` }}
        columnGap={{ base: 4, lg: u(30) }}
        rowGap="14px"
        alignItems="center"
        px={{ base: 0, lg: 2 }}
        py={{ base: 5, lg: u(34) }}
        borderBottom="1px solid"
        borderColor="brand.amberLight"
        _focusVisible={{ ...focusRing, outlineOffset: '-2px' }}
        sx={fine({
          transition: `background .3s ${EASE}, color .3s ${EASE}`,
          '&:hover': { bg: 'brand.amber', color: 'brand.onAmber' },
          '&:hover .date, &:hover .arrow': { color: 'brand.onAmber' },
          '&:hover .arrow': { transform: 'rotate(45deg)' },
        })}
      >
        <Image src={note.logo} alt="" loading="lazy" boxSize={{ base: '48px', lg: u(72) }} borderRadius="12px" objectFit="cover" bg="white" />
        <Box>
          <Text fontSize={{ base: '12px', lg: fs(13) }} fontWeight="bold" letterSpacing="0.18em" textTransform="uppercase">{note.outlet}</Text>
          <Text className="date" mt="6px" fontSize={{ base: '11px', lg: fs(11) }} letterSpacing="0.16em" textTransform="uppercase" color="brand.gray">{note.date}</Text>
        </Box>
        <Text
          as="h3"
          gridColumn={{ base: '1 / -1', lg: 'auto' }}
          gridRow={{ base: 2, lg: 'auto' }}
          maxW="34ch"
          fontSize={{ base: '20px', lg: fs(32, 18) }}
          fontWeight="bold"
          lineHeight={1.14}
          textTransform="uppercase"
        >
          {note.title}
        </Text>
        <Grid
          className="arrow"
          aria-hidden="true"
          boxSize={{ base: '40px', lg: u(54) }}
          placeItems="center"
          borderRadius="full"
          border="1.5px solid currentColor"
          color="brand.amber"
          fontSize="20px"
          transition={`transform .3s ${EASE}`}
        >
          <FiArrowUpRight />
        </Grid>
      </Grid>
    </Box>
  )
}

export default function PressSection() {
  const { press } = playerData
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <Box {...sectionProps} id="prensa" ref={sectionRef} px={sectionPx} sx={screenSx}>
      <Box maxW={contentW} mx="auto">
        <SectionHeading eyebrow="En los medios" title="Prensa" mb={{ base: 7, lg: u(36) }} />
        <Box as="ul" borderTop="1px solid" borderColor="brand.amberLight">
          {press.map((note) => <Headline key={note.url} note={note} />)}
        </Box>
      </Box>
    </Box>
  )
}
