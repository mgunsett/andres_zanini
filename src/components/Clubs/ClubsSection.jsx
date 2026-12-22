import { useEffect, useRef, useState } from 'react'
import { Box, Flex, IconButton, Image, Text } from '@chakra-ui/react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import { EASE, fine, focusRing, contentW, fs, screenSx, sectionProps, sectionPx, u } from '../../lib/ui'
import SectionHeading from '../UI/SectionHeading'

// ─── Clubes "Fichas en riel" ─────────────────────────────────────────
// Una ficha por club en un riel horizontal, del actual hacia atrás: banda con
// años y número de etapa, escudo en un aro (el actual iluminado), nombre, país
// y títulos o vínculo. Las flechas mueven solo el riel, con scrollTo.

const GAP = 16

function ClubCard({ club, stage, current }) {
  const notes = club.titles.length ? club.titles : [club.info].filter(Boolean)
  return (
    <Flex
      as="article"
      role="listitem"
      data-card
      data-reveal
      direction="column"
      position="relative"
      overflow="hidden"
      flex={{ base: '0 0 72vw', sm: '0 0 280px', lg: `0 0 ${u(300)}` }}
      border="1px solid"
      borderColor={current ? 'brand.bone' : 'brand.amberLight'}
      borderRadius="6px"
      bg="brand.brown"
      sx={{
        scrollSnapAlign: 'start',
        ...fine({
          transition: `border-color .3s ${EASE}`,
          '&:hover': { borderColor: 'brand.bone' },
          '&:hover [data-ring]': { transform: 'scale(1.06)' },
        }),
      }}
    >
      <Flex
        justify="space-between"
        align="center"
        px="16px"
        py={{ base: '13px', lg: u(15) }}
        borderBottom="1px solid"
        borderColor="brand.amberLight"
        fontSize={{ base: '11px', lg: fs(12) }}
        fontWeight="bold"
        letterSpacing="0.14em"
        textTransform="uppercase"
        color={current ? 'brand.amber' : 'brand.gray'}
        bg={current ? 'brand.bgRef' : 'transparent'}
      >
        <Text as="span" noOfLines={1}>{club.years}</Text>
        <Text as="span" ml={2} opacity={0.8}>{String(stage).padStart(2, '0')}</Text>
      </Flex>

      <Flex position="relative" flex={1} minH={{ base: '230px', lg: u(330) }} direction="column" align="center" textAlign="center" pt={{ base: '22px', lg: u(36) }} px="16px" pb={{ base: '26px', lg: u(30) }}>
        <Image
          src={club.logo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          position="absolute"
          left="50%"
          bottom="-40px"
          boxSize={{ base: '220px', lg: u(290) }}
          ml={{ base: '-110px', lg: u(-145) }}
          objectFit="contain"
          opacity={current ? 0.12 : 0.07}
          pointerEvents="none"
          filter="grayscale(1)"
        />
        <Flex
          data-ring
          position="relative"
          boxSize={{ base: '84px', lg: u(116) }}
          borderRadius="full"
          border="1.5px solid"
          borderColor="brand.bone"
          align="center"
          justify="center"
          bg="brand.brown"
          boxShadow={current ? '0 0 0 6px var(--chakra-colors-brand-bgRef), 0 0 30px 4px var(--chakra-colors-brand-amberLight)' : 'none'}
          transition={`transform .35s ${EASE}`}
        >
          <Image src={club.logo} alt={`Escudo de ${club.name}`} loading="lazy" boxSize={{ base: '52px', lg: u(72) }} objectFit="contain" />
        </Flex>
        <Text as="h3" position="relative" mt={{ base: '20px', lg: u(28) }} fontSize={{ base: '17px', lg: fs(20, 13) }} fontWeight="bold" letterSpacing="0.06em" textTransform="uppercase" lineHeight={1.15}>
          {club.name}
        </Text>
        <Text position="relative" mt={{ base: '6px', lg: u(8) }} fontSize={{ base: '11px', lg: fs(12) }} fontWeight="bold" letterSpacing="0.2em" textTransform="uppercase" color="brand.dorado">
          {club.country}
        </Text>
        {notes.map((note) => (
          <Flex
            key={note}
            position="relative"
            mt={{ base: '16px', lg: u(20) }}
            gap="8px"
            maxW="24ch"
            fontSize={{ base: '12px', lg: fs(14, 11) }}
            fontWeight="medium"
            lineHeight={1.4}
            _before={{
              content: '""', flex: 'none', boxSize: '9px', mt: '4px', borderRadius: 'full',
              border: '1.5px solid', borderColor: 'brand.dorado', bg: club.titles.length ? 'brand.dorado' : 'transparent',
            }}
          >
            {note}
          </Flex>
        ))}
      </Flex>
    </Flex>
  )
}

export default function ClubsSection() {
  const { clubs } = playerData
  const sectionRef = useRef(null)
  const railRef = useRef(null)
  const [rail, setRail] = useState({ start: true, end: false, progress: 0.2 })
  useReveal(sectionRef)

  const update = () => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setRail({
      start: el.scrollLeft < 4,
      end: el.scrollLeft > max - 4,
      progress: max > 0 ? Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 1,
    })
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const step = (dir) => {
    const el = railRef.current
    const card = el.querySelector('[data-card]')
    el.scrollTo({ left: el.scrollLeft + dir * (card.offsetWidth + GAP), behavior: 'smooth' })
  }

  const onKeyDown = (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    step(dir)
  }

  const arrow = {
    variant: 'unstyled',
    display: 'grid',
    placeItems: 'center',
    minW: 0,
    boxSize: '44px',
    borderRadius: '8px',
    border: '1.5px solid',
    borderColor: 'brand.bone',
    color: 'brand.bone',
    transition: `opacity .25s ${EASE}, transform .25s ${EASE}`,
    _disabled: { opacity: 0.3, cursor: 'default', borderColor: 'brand.gray' },
    _focusVisible: focusRing,
    sx: fine({ '&:not(:disabled):hover': { transform: 'translateY(-2px)' } }),
  }

  return (
    <Box {...sectionProps} id="clubes" ref={sectionRef} px={sectionPx} pt={{ base: 4, lg: sectionProps.pt.lg }} sx={screenSx}>
      <Box maxW={contentW} mx="auto">
        <Flex align="flex-end" justify="space-between" gap={5} mb={{ base: '26px', lg: u(36) }}>
          <SectionHeading eyebrow="Trayectoria" title="Clubes" />
          <Flex gap="10px">
            <IconButton {...arrow} aria-label="Clubes anteriores" isDisabled={rail.start} onClick={() => step(-1)} icon={<FiChevronLeft size={20} />} />
            <IconButton {...arrow} aria-label="Clubes siguientes" isDisabled={rail.end} onClick={() => step(1)} icon={<FiChevronRight size={20} />} />
          </Flex>
        </Flex>

        <Flex
          ref={railRef}
          role="list"
          tabIndex={0}
          aria-label="Clubes de su carrera"
          onScroll={update}
          onKeyDown={onKeyDown}
          position="relative"
          gap={`${GAP}px`}
          overflowX="auto"
          _focusVisible={focusRing}
          sx={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
        >
          {clubs.map((club, i) => <ClubCard key={club.name} club={club} stage={clubs.length - i} current={i === 0} />)}
        </Flex>

        <Box aria-hidden="true" mt={{ base: '22px', lg: u(28) }} h="2px" bg="brand.amberLight" overflow="hidden">
          <Box h="100%" bg="brand.amber" transformOrigin="left" transition={`transform .3s ${EASE}`} style={{ transform: `scaleX(${rail.progress})` }} />
        </Box>
      </Box>
    </Box>
  )
}
